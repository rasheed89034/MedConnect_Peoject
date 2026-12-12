// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import {
//   Activity, AlertCircle, ArrowDownToLine, ArrowRight, Bell, Calendar, CalendarDays,
//   Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardList, Clock, CloudUpload,
//   FileText, Filter, Heart, HeartPulse, Hospital, LayoutDashboard, LogOut, MapPin, Menu,
//   MessageCircle, Navigation, Plus, Search, Send, Settings, Shield, ShieldCheck,
//   Stethoscope, User, UserCheck, UserPlus, Users, Video, X, Bot, LockKeyhole, Eye, EyeOff,
//   Trash2, Phone, Paperclip, Mic, Sparkles, MapPinned, CircleHelp, TrendingUp,
//   IdCard, Database, ClipboardPlus, Mail, Smartphone
// } from 'lucide-react';
// import { askHealthAssistant, searchPlaces } from './api';
// import { buildWhatsAppLink, cnicDigits, formatCnic, isValidCnic, maskCnic, normalizePhone } from './utils';
// import MedicalFolders from './components/patient/MedicalFolders';
// import CnicLookup from './components/doctor/CnicLookup';

// const THEME_OPTIONS = [
//   { id: 'mint', label: 'Mint', top: '#e6f5f1', bottom: '#0e766e', meta: '#0e766e' },
//   { id: 'blue', label: 'Ocean Blue', top: '#edf3fc', bottom: '#355c9a', meta: '#355c9a' },
//   { id: 'rose', label: 'Warm Rose', top: '#f7f1ec', bottom: '#944449', meta: '#944449' },
//   { id: 'sage', label: 'Sage Green', top: '#eef3ea', bottom: '#5a774b', meta: '#5a774b' },
//   { id: 'lavender', label: 'Midnight Lavender', top: '#131736', bottom: '#8392ff', meta: '#141a38' },
//   { id: 'amber', label: 'Obsidian Gold', top: '#16181c', bottom: '#dfb14b', meta: '#181b20' }
// ];

// // Placeholder only. Replace with each doctor's real WhatsApp number (doctors enter theirs when they register).
// const DEMO_WHATSAPP = '+92 300 0000000';

// const doctorsSeed = [
//   { id: 1, name: 'Dr. Ayesha Khan', specialty: 'Cardiologist', city: 'Islamabad', hospital: 'Shifa International Hospital', rating: '4.9', experience: '12 years', fee: 'Rs. 2,000', available: true, initials: 'AK', color: 'mint', next: 'Today, 4:30 PM', lat: 33.7077, lon: 73.0501, whatsapp: DEMO_WHATSAPP },
//   { id: 2, name: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', city: 'Rawalpindi', hospital: 'Maryam Memorial Hospital', rating: '4.8', experience: '9 years', fee: 'Rs. 1,800', available: true, initials: 'HS', color: 'blue', next: 'Today, 6:00 PM', lat: 33.6007, lon: 73.0679, whatsapp: DEMO_WHATSAPP },
//   { id: 3, name: 'Dr. Sara Ahmed', specialty: 'Dermatologist', city: 'Islamabad', hospital: 'Kulsum International Hospital', rating: '4.9', experience: '8 years', fee: 'Rs. 1,500', available: false, initials: 'SA', color: 'peach', next: 'Tomorrow, 10:00 AM', lat: 33.7150, lon: 73.0780, whatsapp: DEMO_WHATSAPP },
//   { id: 4, name: 'Dr. Bilal Mahmood', specialty: 'Pediatrician', city: 'Attock', hospital: 'DHQ Hospital Attock', rating: '4.7', experience: '15 years', fee: 'Rs. 1,200', available: true, initials: 'BM', color: 'lavender', next: 'Today, 5:15 PM', lat: 33.7660, lon: 72.3609, whatsapp: DEMO_WHATSAPP },
//   { id: 5, name: 'Dr. Zainab Ali', specialty: 'General Physician', city: 'Peshawar', hospital: 'Rehman Medical Institute', rating: '4.8', experience: '10 years', fee: 'Rs. 1,000', available: true, initials: 'ZA', color: 'mint', next: 'Tomorrow, 11:30 AM', lat: 34.0043, lon: 71.5249, whatsapp: DEMO_WHATSAPP },
//   { id: 6, name: 'Dr. Usman Tariq', specialty: 'Orthopedic', city: 'Lahore', hospital: 'Doctors Hospital', rating: '4.6', experience: '11 years', fee: 'Rs. 2,000', available: true, initials: 'UT', color: 'blue', next: 'Friday, 2:00 PM', lat: 31.4697, lon: 74.2728, whatsapp: DEMO_WHATSAPP }
// ];

// const initialAppointments = [
//   { id: 1, patientId: 'u1', doctor: 'Dr. Ayesha Khan', specialty: 'Cardiologist', date: 'Today, Nov 27', time: '4:30 PM', type: 'Video consultation', status: 'Confirmed', initials: 'AK', color: 'mint' },
//   { id: 2, patientId: 'u1', doctor: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', date: 'Nov 29, 2026', time: '11:00 AM', type: 'In-person visit', status: 'Pending', initials: 'HS', color: 'blue' },
//   { id: 3, patientId: 'u1', doctor: 'Dr. Sara Ahmed', specialty: 'Dermatologist', date: 'Dec 02, 2026', time: '10:00 AM', type: 'Video consultation', status: 'Confirmed', initials: 'SA', color: 'peach' }
// ];

// const foldersSeed = [
//   { id: 'fld_cardio', patientId: 'u1', name: 'Dr. Ayesha — Cardiology', doctorName: 'Dr. Ayesha Khan', notes: 'Heart checkups and blood work', createdAt: 'Nov 12, 2026' },
//   { id: 'fld_neuro', patientId: 'u1', name: 'Dr. Hamza — Neurology', doctorName: 'Dr. Hamza Siddiqui', notes: 'Prescriptions and chest imaging', createdAt: 'Oct 28, 2026' }
// ];

// const recordsSeed = [
//   { id: 1, patientId: 'u1', folderId: 'fld_cardio', title: 'Complete Blood Count (CBC)', category: 'Lab result', date: 'Nov 18, 2026', doctor: 'Dr. Ayesha Khan', type: 'PDF', size: '248 KB', color: 'red' },
//   { id: 2, patientId: 'u1', folderId: 'fld_cardio', title: 'Cardiology Consultation', category: 'Doctor report', date: 'Nov 12, 2026', doctor: 'Dr. Ayesha Khan', type: 'PDF', size: '1.2 MB', color: 'blue' },
//   { id: 3, patientId: 'u1', folderId: 'fld_neuro', title: 'Prescription — Vitamin D', category: 'Prescription', date: 'Oct 28, 2026', doctor: 'Dr. Hamza Siddiqui', type: 'PDF', size: '186 KB', color: 'green' },
//   { id: 4, patientId: 'u1', folderId: 'fld_neuro', title: 'Chest X-Ray', category: 'Imaging', date: 'Oct 14, 2026', doctor: 'City Diagnostic Centre', type: 'JPG', size: '3.4 MB', color: 'purple' }
// ];

// const specialtiesSeed = ['All specialties', 'Cardiologist', 'Neurologist', 'Dermatologist', 'Pediatrician', 'General Physician', 'Orthopedic', 'Dentist', 'Gynecologist'];

// const seedAccounts = [
//   { id: 'u1', name: 'Muazzam Ali', email: 'muazzam@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000001-1', phone: '+92 300 0000000', whatsapp: '+92 300 0000000', city: 'Islamabad', joined: 'Nov 01, 2026', status: 'Active' },
//   { id: 'u2', name: 'Dr. Ayesha Khan', email: 'ayesha@medconnect.pk', password: 'password123', role: 'Doctor', cnic: '61101-0000002-2', phone: '+92 301 5551234', whatsapp: DEMO_WHATSAPP, city: 'Islamabad', specialty: 'Cardiologist', hospital: 'Shifa International Hospital', joined: 'Oct 18, 2026', status: 'Active' },
//   { id: 'u3', name: 'Admin User', email: 'admin@medconnect.pk', password: 'password123', role: 'Administrator', cnic: '61101-0000003-3', phone: '+92 300 9998877', city: 'Islamabad', joined: 'Oct 10, 2026', status: 'Active' },
//   { id: 'u4', name: 'Amina Raza', email: 'amina@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000004-4', phone: '+92 300 0000000', whatsapp: '+92 300 0000000', city: 'Attock', joined: 'Nov 10, 2026', status: 'Active' },
//   { id: 'u5', name: 'Usman Khan', email: 'usman@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000005-5', phone: '+92 300 0000000', city: 'Rawalpindi', joined: 'Nov 14, 2026', status: 'Active' }
// ];

// // Older saved browser data may lack the new fields (CNIC, WhatsApp) or the new demo accounts.
// function fillSeedFields(acc) {
//   const seed = seedAccounts.find(x => x.id === acc.id);
//   if (!seed) return acc;
//   return { ...acc, cnic: acc.cnic || seed.cnic, whatsapp: acc.whatsapp ?? seed.whatsapp };
// }
// function migrateAccounts(list) {
//   const base = Array.isArray(list) ? list.map(fillSeedFields) : seedAccounts;
//   const missing = seedAccounts.filter(x => !base.some(a => a.id === x.id));
//   return [...base, ...missing];
// }

// const todayLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
// const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

// const consultationsSeed = [
//   {
//     id: 'c1', patientId: 'u1', patientName: 'Muazzam Ali', doctorId: 1, doctorName: 'Dr. Ayesha Khan', specialty: 'Cardiologist',
//     mode: 'Video', symptoms: 'Discuss my recent test results', status: 'Active', date: 'Nov 27, 2026', time: '4:30 PM',
//     messages: [
//       { from: 'doctor', text: 'Hello! I have reviewed your appointment request. How have you been feeling?', time: '4:02 PM' },
//       { from: 'patient', text: 'Hello doctor, I wanted to discuss my recent test results.', time: '4:04 PM' }
//     ]
//   },
//   {
//     id: 'c2', patientId: 'u4', patientName: 'Amina Raza', doctorId: 4, doctorName: 'Dr. Bilal Mahmood', specialty: 'Pediatrician',
//     mode: 'WhatsApp', symptoms: 'My child has had a mild fever for two days', status: 'Requested', date: 'Nov 26, 2026', time: 'As soon as possible',
//     messages: [{ from: 'patient', text: 'Consultation request: My child has had a mild fever for two days', time: '9:15 AM' }]
//   }
// ];

// function getInitials(name = '') {
//   const parts = name.replace(/^dr\.?\s+/i, '').trim().split(/\s+/).filter(Boolean);
//   if (!parts.length) return 'MC';
//   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
//   return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
// }

// function readStorage(key, fallback) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : fallback;
//   } catch {
//     return fallback;
//   }
// }

// function writeStorage(key, value) {
//   try {
//     localStorage.setItem(key, JSON.stringify(value));
//   } catch {
//     // Ignore storage quota errors
//   }
// }

// function Avatar({ initials, color = 'mint', size = 'md' }) {
//   return <div className={`avatar ${color} ${size}`}>{initials}</div>;
// }

// function Badge({ children, tone = 'gray', dot = false }) {
//   return <span className={`badge ${tone}`}>{dot && <i />}{children}</span>;
// }

// function Stat({ label, value, change, icon: Icon, tone = 'mint' }) {
//   return (
//     <div className="stat-card">
//       <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
//       <div className="stat-label">{label}</div>
//       <div className="stat-value">{value}</div>
//       {change && <div className="stat-change"><TrendingUp size={13} />{change}</div>}
//     </div>
//   );
// }

// function ThemePalette({ theme, setTheme }) {
//   return (
//     <div className="theme-palette" aria-label="Choose color theme">
//       {THEME_OPTIONS.map(t => (
//         <button
//           key={t.id}
//           type="button"
//           title={`${t.label} theme`}
//           aria-label={`${t.label} theme`}
//           className={`theme-dot ${theme === t.id ? 'selected' : ''}`}
//           style={{ '--dot-top': t.top, '--dot-bottom': t.bottom }}
//           onClick={() => setTheme(t.id)}
//         />
//       ))}
//     </div>
//   );
// }

// function getDemoAIReply(text) {
//   const q = text.toLowerCase();
//   if (q.includes('cbc') || q.includes('blood test')) {
//     return 'A Complete Blood Count (CBC) measures red blood cells (oxygen transport), white blood cells (immune response), hemoglobin, hematocrit, and platelets (clotting). Ask your doctor which specific values are outside the reference range for your age and symptoms.';
//   }
//   if (q.includes('cardio') || q.includes('heart')) {
//     return 'Before a cardiology visit, bring recent ECG/lab reports, a list of current medications or supplements, and note when any chest discomfort, shortness of breath, or palpitations occur (at rest or during exertion).';
//   }
//   if (q.includes('pressure') || q.includes('bp')) {
//     return 'Blood pressure has two numbers: systolic (top, pressure when your heart beats) and diastolic (bottom, pressure when your heart rests). For most adults, below 120/80 mmHg is considered normal. Track readings at the same time daily to share with your doctor.';
//   }
//   if (q.includes('question') || q.includes('ask')) {
//     return 'Helpful questions for your doctor:\n1. What are the possible causes of my symptoms?\n2. Which tests do I actually need right now?\n3. What are my treatment options and their side effects?\n4. When should I follow up or seek urgent care?';
//   }
//   return 'Thanks for your question! In this frontend demo mode, I can share general health guidance, help you prepare questions for your appointment, or guide you to book a specialist in Find a Doctor. For personal diagnosis or urgent symptoms, always consult a qualified doctor.';
// }

// export default function App() {
//   const [theme, setTheme] = useState(() => readStorage('medconnect_theme', 'mint'));
//   const [accounts, setAccounts] = useState(() => migrateAccounts(readStorage('medconnect_accounts', seedAccounts)));
//   const [currentUser, setCurrentUser] = useState(() => {
//     const saved = readStorage('medconnect_session', seedAccounts[0]);
//     return saved ? fillSeedFields(saved) : saved;
//   });
//   const [role, setRole] = useState(() => readStorage('medconnect_session', seedAccounts[0])?.role || 'Patient');
//   const [page, setPage] = useState('Overview');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);

//   const [search, setSearch] = useState('');
//   const [doctorQuery, setDoctorQuery] = useState('');
//   const [city, setCity] = useState('');
//   const [specialty, setSpecialty] = useState('All specialties');
//   const [availabilityOnly, setAvailabilityOnly] = useState(false);
//   const [doctors, setDoctors] = useState(() => readStorage('medconnect_doctors', doctorsSeed).map(d => ({ ...d, whatsapp: d.whatsapp ?? DEMO_WHATSAPP })));
//   const [appointments, setAppointments] = useState(() => readStorage('medconnect_appointments', initialAppointments));
//   const [records, setRecords] = useState(() => readStorage('medconnect_records', recordsSeed));
//   const [folders, setFolders] = useState(() => readStorage('medconnect_folders', foldersSeed));
//   const [specialties, setSpecialties] = useState(specialtiesSeed);

//   const [modal, setModal] = useState('');
//   const [selectedDoctor, setSelectedDoctor] = useState(null);
//   const [toast, setToast] = useState('');
//   const [logoutModal, setLogoutModal] = useState(false);
//   const [authMode, setAuthMode] = useState('signin');

//   const [locationQuery, setLocationQuery] = useState('');
//   const [placeResults, setPlaceResults] = useState([]);
//   const [placeLoading, setPlaceLoading] = useState(false);
//   const [placeError, setPlaceError] = useState('');
//   const [selectedPlace, setSelectedPlace] = useState(null);

//   const [aiMessages, setAiMessages] = useState([
//     { role: 'assistant', content: 'Hello! I’m your MedConnect AI health assistant. I can help explain general health topics, prepare questions for your doctor, and guide you around MedConnect. I’m not a substitute for professional medical advice. How can I help today?' }
//   ]);
//   const [aiInput, setAiInput] = useState('');
//   const [aiLoading, setAiLoading] = useState(false);

//   const [consultations, setConsultations] = useState(() => readStorage('medconnect_consultations', consultationsSeed));
//   const [activeConsultId, setActiveConsultId] = useState('');
//   const [consultTarget, setConsultTarget] = useState(null);
//   const [videoCall, setVideoCall] = useState(null);

//   const [consent, setConsent] = useState([
//     { doctor: 'Dr. Ayesha Khan', specialty: 'Cardiologist', access: 'Full medical history', expires: 'Dec 15, 2026', active: true },
//     { doctor: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', access: 'Reports & prescriptions', expires: 'Nov 30, 2026', active: true }
//   ]);

//   const [doctorsPending, setDoctorsPending] = useState([
//     { id: 1, name: 'Dr. Farhan Malik', specialty: 'Cardiologist', city: 'Islamabad', hospital: 'PIMS Hospital', experience: '9 years', fee: 'Rs. 1,800', submitted: 'Nov 25, 2026', initials: 'FM' },
//     { id: 2, name: 'Dr. Hira Shah', specialty: 'Gynecologist', city: 'Peshawar', hospital: 'Khyber Teaching Hospital', experience: '7 years', fee: 'Rs. 1,500', submitted: 'Nov 24, 2026', initials: 'HS' }
//   ]);

//   useEffect(() => {
//     document.documentElement.dataset.theme = theme;
//     writeStorage('medconnect_theme', theme);
//     const meta = document.querySelector('meta[name="theme-color"]');
//     const active = THEME_OPTIONS.find(t => t.id === theme);
//     if (meta && active) meta.setAttribute('content', active.meta);
//   }, [theme]);

//   useEffect(() => { writeStorage('medconnect_accounts', accounts); }, [accounts]);
//   useEffect(() => { writeStorage('medconnect_session', currentUser); }, [currentUser]);
//   useEffect(() => { writeStorage('medconnect_doctors', doctors); }, [doctors]);
//   useEffect(() => { writeStorage('medconnect_appointments', appointments); }, [appointments]);
//   useEffect(() => { writeStorage('medconnect_records', records); }, [records]);
//   useEffect(() => { writeStorage('medconnect_folders', folders); }, [folders]);
//   useEffect(() => { writeStorage('medconnect_consultations', consultations); }, [consultations]);

//   const notify = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(''), 3200);
//   };

//   const navPatient = [
//     ['Overview', LayoutDashboard],
//     ['Find a Doctor', Stethoscope],
//     ['Appointments', CalendarDays],
//     ['Medical Records', FileText],
//     ['My Health Data', Database],
//     ['Online Consultation', MessageCircle],
//     ['AI Health Assistant', Sparkles],
//     ['Access & Privacy', ShieldCheck]
//   ];
//   const navDoctor = [
//     ['Overview', LayoutDashboard],
//     ['My Appointments', CalendarDays],
//     ['Patient Data', Database],
//     ['Patient Records', FileText],
//     ['Consultations', MessageCircle],
//     ['My Schedule', Clock]
//   ];
//   const navAdmin = [
//     ['Overview', LayoutDashboard],
//     ['Doctor Verification', UserCheck],
//     ['User Management', Users],
//     ['Patient Data', Database],
//     ['Master Data', Hospital],
//     ['Appointments', CalendarDays],
//     ['Analytics', Activity]
//   ];

//   const nav = role === 'Patient' ? navPatient : role === 'Doctor' ? navDoctor : navAdmin;
//   const go = (p) => { setPage(p); setSidebarOpen(false); setProfileMenuOpen(false); setSearch(''); };

//   const filteredDoctors = useMemo(() => doctors.filter(d =>
//     (!doctorQuery || `${d.name} ${d.hospital} ${d.specialty}`.toLowerCase().includes(doctorQuery.toLowerCase())) &&
//     (!city || d.city.toLowerCase().includes(city.toLowerCase())) &&
//     (specialty === 'All specialties' || d.specialty === specialty) &&
//     (!availabilityOnly || d.available)
//   ), [doctors, doctorQuery, city, specialty, availabilityOnly]);

//   const quickSearchItems = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     if (!q) return [];
//     const pageHits = nav
//       .filter(([label]) => label.toLowerCase().includes(q))
//       .map(([label]) => ({ kind: 'Page', label, action: () => go(label) }));
//     const docHits = doctors
//       .filter(d => `${d.name} ${d.specialty} ${d.city}`.toLowerCase().includes(q))
//       .slice(0, 4)
//       .map(d => ({
//         kind: d.specialty,
//         label: d.name,
//         action: () => {
//           setDoctorQuery(d.name);
//           go('Find a Doctor');
//         }
//       }));
//     return [...pageHits, ...docHits].slice(0, 6);
//   }, [search, nav, doctors]);

//   const handleSignIn = (email, password) => {
//     const match = accounts.find(a => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
//     if (!match) return 'Invalid email or password. Try a demo account below or create a new account.';
//     if (match.status === 'Suspended') return 'This account is currently suspended. Contact an administrator.';
//     setCurrentUser(match);
//     setRole(match.role);
//     setPage('Overview');
//     notify(`Welcome back, ${match.name}!`);
//     return '';
//   };

//   const handleCreateAccount = (form) => {
//     const exists = accounts.some(a => a.email.toLowerCase() === form.email.trim().toLowerCase());
//     if (exists) return 'An account with this email already exists. Please sign in instead.';
//     const cnic = cnicDigits(form.cnic);
//     if (!isValidCnic(cnic)) return 'Please enter a valid 13-digit CNIC number.';
//     if (accounts.some(a => a.cnic && cnicDigits(a.cnic) === cnic)) return 'An account with this CNIC already exists. Please sign in instead.';
//     const newUser = {
//       id: `u_${Date.now()}`,
//       name: form.name.trim(),
//       email: form.email.trim().toLowerCase(),
//       cnic: formatCnic(cnic),
//       password: form.password,
//       role: form.role,
//       phone: form.phone.trim() || '+92 300 0000000',
//       whatsapp: form.whatsapp?.trim() || form.phone.trim() || '',
//       city: form.city.trim() || 'Islamabad',
//       specialty: form.specialty || 'General Physician',
//       hospital: form.hospital?.trim() || 'MedConnect Clinic',
//       experience: form.experience?.trim() || '5 years',
//       fee: form.fee?.trim() || 'Rs. 1,500',
//       joined: todayLabel(),
//       status: 'Active'
//     };
//     setAccounts(prev => [newUser, ...prev]);
//     if (newUser.role === 'Doctor') {
//       setDoctorsPending(prev => [{
//         id: Date.now(),
//         name: newUser.name.startsWith('Dr.') ? newUser.name : `Dr. ${newUser.name}`,
//         specialty: newUser.specialty,
//         city: newUser.city,
//         hospital: newUser.hospital,
//         experience: newUser.experience,
//         fee: newUser.fee,
//         whatsapp: newUser.whatsapp,
//         submitted: todayLabel(),
//         initials: getInitials(newUser.name)
//       }, ...prev]);
//     }
//     setCurrentUser(newUser);
//     setRole(newUser.role);
//     setPage('Overview');
//     notify(`Account created! Signed in as ${newUser.name}.`);
//     return '';
//   };

//   const handleQuickDemo = (demoRole) => {
//     // Always open the built-in demo account for that role, even if newer accounts exist.
//     const seed = seedAccounts.find(a => a.role === demoRole);
//     const found = accounts.find(a => a.id === seed.id) || seed;
//     setCurrentUser(found);
//     setRole(found.role);
//     setPage('Overview');
//     notify(`Signed in to ${found.role} workspace.`);
//   };

//   const performLogout = () => {
//     setLogoutModal(false);
//     setProfileMenuOpen(false);
//     setSidebarOpen(false);
//     setCurrentUser(null);
//     setAuthMode('signin');
//     notify('You have been signed out.');
//   };

//   const updateCurrentProfile = (updates) => {
//     const updated = { ...currentUser, ...updates };
//     setCurrentUser(updated);
//     setAccounts(prev => prev.map(a => a.id === updated.id ? updated : a));
//     notify('Profile updated successfully.');
//   };

//   const handlePlaceSearch = async (e) => {
//     e?.preventDefault();
//     if (!locationQuery.trim()) return;
//     setPlaceLoading(true);
//     setPlaceError('');
//     try {
//       const results = await searchPlaces(locationQuery);
//       setPlaceResults(results);
//       if (!results.length) setPlaceError('No places found. Try a nearby city, hospital, or landmark.');
//     } catch (err) {
//       setPlaceError(err.message + ' Check your internet connection.');
//     } finally {
//       setPlaceLoading(false);
//     }
//   };

//   const choosePlace = (p) => {
//     setSelectedPlace(p);
//     setPlaceResults([]);
//     setLocationQuery(p.display_name);
//     setCity(p.address?.city || p.address?.town || p.address?.state || '');
//   };

//   const detectLocation = () => {
//     if (!navigator.geolocation) {
//       notify('Location is not supported by this browser.');
//       return;
//     }
//     navigator.geolocation.getCurrentPosition(async pos => {
//       const lat = pos.coords.latitude, lon = pos.coords.longitude;
//       try {
//         const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
//         const p = await r.json();
//         setLocationQuery(p.display_name || 'Your current location');
//         setSelectedPlace(p);
//         setCity(p.address?.city || p.address?.town || '');
//       } catch {
//         setLocationQuery('Your current location');
//       }
//       notify('Showing places near your current location.');
//     }, () => notify('Location permission was not granted. You can search for a city instead.'));
//   };

//   const bookDoctor = (d) => { setSelectedDoctor(d); setModal('booking'); };

//   const confirmBooking = (e) => {
//     e.preventDefault();
//     if (!selectedDoctor) return;
//     const form = new FormData(e.currentTarget);
//     setAppointments(prev => [{
//       id: Date.now(),
//       patientId: currentUser.id,
//       doctor: selectedDoctor.name,
//       specialty: selectedDoctor.specialty,
//       date: form.get('date') || 'Nov 30, 2026',
//       time: form.get('time') || '10:00 AM',
//       type: form.get('type') || 'Video consultation',
//       status: 'Pending',
//       initials: selectedDoctor.initials,
//       color: selectedDoctor.color
//     }, ...prev]);
//     setModal('');
//     notify('Appointment request submitted successfully.');
//     go('Appointments');
//   };

//   const uploadRecord = (e) => {
//     const files = Array.from(e.target.files || []);
//     if (!files.length) return;
//     setRecords(prev => [
//       ...files.map((f, i) => ({
//         id: Date.now() + i,
//         patientId: currentUser.id,
//         title: f.name,
//         category: f.type.includes('image') ? 'Imaging' : 'Lab result',
//         date: 'Nov 27, 2026',
//         doctor: `Uploaded by ${currentUser?.name || 'You'}`,
//         type: (f.name.split('.').pop() || 'FILE').toUpperCase(),
//         size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
//         color: 'blue'
//       })),
//       ...prev
//     ]);
//     notify(`${files.length} file(s) added to your medical records.`);
//     e.target.value = '';
//   };

//   const sendAI = async (e) => {
//     e.preventDefault();
//     if (!aiInput.trim() || aiLoading) return;
//     const promptText = aiInput.trim();
//     const next = [...aiMessages, { role: 'user', content: promptText }];
//     setAiMessages(next);
//     setAiInput('');
//     setAiLoading(true);
//     try {
//       const reply = await askHealthAssistant(next.map(m => ({ role: m.role, content: m.content })));
//       setAiMessages(v => [...v, { role: 'assistant', content: reply }]);
//     } catch {
//       await new Promise(r => setTimeout(r, 450));
//       setAiMessages(v => [...v, { role: 'assistant', content: getDemoAIReply(promptText) }]);
//     } finally {
//       setAiLoading(false);
//     }
//   };

//   const openWhatsApp = (phone, message) => {
//     const link = buildWhatsAppLink(phone, message);
//     if (!link) {
//       notify('No valid WhatsApp number is saved for this contact yet.');
//       return false;
//     }
//     window.open(link, '_blank', 'noopener,noreferrer');
//     return true;
//   };

//   // Never put CNIC or other identity numbers in the pre-filled message.
//   const whatsappDoctor = (d, reason = '') => openWhatsApp(
//     d.whatsapp,
//     `Hello ${d.name}, this is ${currentUser?.name || 'a patient'} from MedConnect. I would like an online checkup.${reason ? ` Reason: ${reason}` : ''}`
//   );

//   const startConsult = (d) => { setConsultTarget(d || null); setModal('consult'); };

//   const createConsultation = ({ doctorId, mode, symptoms, time }) => {
//     const d = doctors.find(x => String(x.id) === String(doctorId));
//     if (!d) return;
//     const id = `c_${Date.now()}`;
//     setConsultations(prev => [{
//       id, patientId: currentUser.id, patientName: currentUser.name,
//       doctorId: d.id, doctorName: d.name, specialty: d.specialty,
//       mode, symptoms, status: 'Requested', date: todayLabel(), time,
//       messages: [{ from: 'patient', text: `Consultation request: ${symptoms}`, time: nowTime() }]
//     }, ...prev]);
//     setActiveConsultId(id);
//     setModal('');
//     setConsultTarget(null);
//     go('Online Consultation');
//     if (mode === 'WhatsApp') {
//       if (whatsappDoctor(d, symptoms)) notify('Consultation requested. WhatsApp opened with your message.');
//     } else {
//       notify('Consultation request sent to the doctor.');
//     }
//   };

//   const sendConsult = (id, text) => {
//     const from = role === 'Doctor' ? 'doctor' : 'patient';
//     setConsultations(prev => prev.map(c => c.id === id ? { ...c, messages: [...c.messages, { from, text, time: nowTime() }] } : c));
//     if (from === 'patient') {
//       // Demo-only auto reply so the chat feels alive without a backend.
//       setTimeout(() => {
//         setConsultations(prev => prev.map(c => c.id === id && c.status === 'Active'
//           ? { ...c, messages: [...c.messages, { from: 'doctor', text: 'Thank you for sharing that. Let’s review your symptoms and test values during our consultation.', time: nowTime() }] }
//           : c));
//       }, 900);
//     }
//   };

//   const updateConsultStatus = (id, status) => {
//     setConsultations(prev => prev.map(c => c.id === id ? { ...c, status } : c));
//     notify(`Consultation marked as ${status}.`);
//   };

//   const approveDoctor = (id) => {
//     const doc = doctorsPending.find(d => d.id === id);
//     if (doc) {
//       setDoctors(prev => [{
//         id: Date.now(),
//         name: doc.name,
//         specialty: doc.specialty,
//         city: doc.city,
//         hospital: doc.hospital || 'MedConnect Partner Clinic',
//         rating: '4.9',
//         experience: doc.experience || '8 years',
//         fee: doc.fee || 'Rs. 1,500',
//         whatsapp: doc.whatsapp ?? DEMO_WHATSAPP,
//         available: true,
//         initials: doc.initials,
//         color: 'mint',
//         next: 'Tomorrow, 10:00 AM'
//       }, ...prev]);
//     }
//     setDoctorsPending(v => v.filter(d => d.id !== id));
//     notify('Doctor approved and added to directory.');
//   };

//   if (!currentUser) {
//     return (
//       <>
//         <AuthScreen
//           mode={authMode}
//           setMode={setAuthMode}
//           theme={theme}
//           setTheme={setTheme}
//           specialties={specialties}
//           onSignIn={handleSignIn}
//           onCreateAccount={handleCreateAccount}
//           onQuickDemo={handleQuickDemo}
//         />
//         {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
//       </>
//     );
//   }

//   const isPatientRole = role === 'Patient';
//   // Patients only ever see their own data; doctors/admins see everything in this demo.
//   const myRecords = isPatientRole ? records.filter(r => (r.patientId || 'u1') === currentUser.id) : records;
//   const myAppointments = isPatientRole ? appointments.filter(a => (a.patientId || 'u1') === currentUser.id) : appointments;
//   const visibleConsultations = isPatientRole ? consultations.filter(c => c.patientId === currentUser.id) : consultations;

//   return (
//     <div className="app-shell">
//       <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
//         <div className="brand">
//           <div className="brand-mark"><HeartPulse size={22} /></div>
//           <div><b>Med<span>Connect</span></b><small>HEALTHCARE, CONNECTED</small></div>
//           <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
//         </div>

//         <div className="workspace-label">WORKSPACE</div>
//         <div className="role-switch">
//           <span>Viewing as</span>
//           <select value={role} onChange={e => { setRole(e.target.value); setPage('Overview'); }}>
//             <option>Patient</option>
//             <option>Doctor</option>
//             <option>Administrator</option>
//           </select>
//           <ChevronDown size={14} />
//         </div>

//         <div className="nav-label">MENU</div>
//         <nav>
//           {nav.map(([label, Icon]) => (
//             <button key={label} className={`nav-link ${page === label ? 'active' : ''}`} onClick={() => go(label)}>
//               <Icon size={18} />
//               <span>{label}</span>
//               {label === 'Doctor Verification' && doctorsPending.length > 0 && <em>{doctorsPending.length}</em>}
//             </button>
//           ))}
//         </nav>

//         <div className="sidebar-bottom">
//           <div className="help-card">
//             <div className="help-icon"><CircleHelp size={17} /></div>
//             <b>Need some help?</b>
//             <p>Visit our help centre for support and guidance.</p>
//             <button onClick={() => notify('Help centre will be available soon.')}>Get support <ArrowRight size={13} /></button>
//           </div>
//           <button className={`nav-link ${page === 'Settings' ? 'active' : ''}`} onClick={() => go('Settings')}>
//             <Settings size={18} />Settings
//           </button>
//           <button className="nav-link logout-link" onClick={() => setLogoutModal(true)}>
//             <LogOut size={18} />Sign out
//           </button>
//           <div className="sidebar-foot">© 2026 MedConnect <span>v1.2.0</span></div>
//         </div>
//       </aside>

//       {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}

//       <main className="main-area">
//         <header className="topbar">
//           <div className="top-left">
//             <button className="hamburger" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
//             <div className="breadcrumb">Workspace <ChevronRight size={14} /> <b>{page}</b></div>
//           </div>

//           <div className="top-actions">
//             <div className="top-search">
//               <Search size={16} />
//               <input placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)} />
//               <kbd>⌘ K</kbd>
//               {quickSearchItems.length > 0 && (
//                 <div className="global-search-results">
//                   {quickSearchItems.map((item, idx) => (
//                     <button key={idx} type="button" onClick={item.action}>
//                       <span>{item.label}</span>
//                       <small>{item.kind}</small>
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <button className="icon-button notification" onClick={() => notify('You are all caught up!')}>
//               <Bell size={18} /><i />
//             </button>

//             <ThemePalette theme={theme} setTheme={setTheme} />

//             <div className="top-divider" />

//             <div className="profile-menu-wrap">
//               <button className="profile-mini" onClick={() => setProfileMenuOpen(v => !v)}>
//                 <Avatar initials={getInitials(currentUser.name)} size="sm" />
//                 <span>
//                   <b>{currentUser.name}</b>
//                   <small>{role}</small>
//                 </span>
//                 <ChevronDown size={14} />
//               </button>
//               {profileMenuOpen && (
//                 <div className="profile-dropdown">
//                   <div className="profile-dropdown-head">
//                     <b>{currentUser.name}</b>
//                     <small>{currentUser.email}</small>
//                   </div>
//                   <button onClick={() => go('Profile')}><User size={14} /> My Profile</button>
//                   <button onClick={() => { setProfileMenuOpen(false); setCurrentUser(null); setAuthMode('signup'); }}>
//                     <UserPlus size={14} /> Create new account
//                   </button>
//                   <button className="danger" onClick={() => { setProfileMenuOpen(false); setLogoutModal(true); }}>
//                     <LogOut size={14} /> Sign out
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </header>

//         <div className="page-content">
//           {page === 'Overview' && role === 'Patient' && (
//             <PatientOverview user={currentUser} go={go} appointments={myAppointments} records={myRecords} doctors={doctors} bookDoctor={bookDoctor} consultDoctor={startConsult} whatsappDoctor={d => whatsappDoctor(d)} />
//           )}
//           {page === 'Overview' && role === 'Doctor' && (
//             <DoctorOverview user={currentUser} go={go} appointments={appointments} />
//           )}
//           {page === 'Overview' && role === 'Administrator' && (
//             <AdminOverview go={go} pending={doctorsPending} appointments={appointments} doctors={doctors} accounts={accounts} />
//           )}

//           {page === 'Find a Doctor' && (
//             <DoctorDirectory
//               doctors={filteredDoctors}
//               specialties={specialties}
//               query={doctorQuery}
//               setQuery={setDoctorQuery}
//               city={city}
//               setCity={setCity}
//               specialty={specialty}
//               setSpecialty={setSpecialty}
//               availabilityOnly={availabilityOnly}
//               setAvailabilityOnly={setAvailabilityOnly}
//               bookDoctor={bookDoctor}
//               consultDoctor={startConsult}
//               whatsappDoctor={d => whatsappDoctor(d)}
//               locationQuery={locationQuery}
//               setLocationQuery={setLocationQuery}
//               placeResults={placeResults}
//               placeLoading={placeLoading}
//               placeError={placeError}
//               handlePlaceSearch={handlePlaceSearch}
//               choosePlace={choosePlace}
//               selectedPlace={selectedPlace}
//               detectLocation={detectLocation}
//             />
//           )}

//           {(page === 'Appointments' || page === 'My Appointments') && (
//             <Appointments appointments={myAppointments} setAppointments={setAppointments} role={role} go={go} notify={notify} />
//           )}
//           {(page === 'Medical Records' || page === 'Patient Records') && (
//             role === 'Patient' ? (
//               <MedicalFolders
//                 currentUser={currentUser}
//                 folders={folders}
//                 setFolders={setFolders}
//                 records={records}
//                 setRecords={setRecords}
//                 notify={notify}
//               />
//             ) : (
//               <MedicalRecords records={myRecords} setRecords={setRecords} uploadRecord={uploadRecord} role={role} notify={notify} />
//             )
//           )}
//           {page === 'Access & Privacy' && <Privacy consent={consent} setConsent={setConsent} notify={notify} />}
//           {page === 'AI Health Assistant' && <AIAssistant messages={aiMessages} input={aiInput} setInput={setAiInput} send={sendAI} loading={aiLoading} />}
//           {(page === 'Online Consultation' || page === 'Consultations') && (
//             <Consultation
//               role={role}
//               currentUser={currentUser}
//               doctors={doctors}
//               accounts={accounts}
//               consultations={visibleConsultations}
//               activeId={activeConsultId}
//               setActiveId={setActiveConsultId}
//               send={sendConsult}
//               setStatus={updateConsultStatus}
//               onNew={() => startConsult(null)}
//               onStartVideo={setVideoCall}
//               onWhatsApp={openWhatsApp}
//             />
//           )}
//           {(page === 'Patient Data' || page === 'My Health Data' || page === 'My Patients') && (
//             <PatientData
//               role={role}
//               currentUser={currentUser}
//               accounts={accounts}
//               folders={folders}
//               records={records}
//               appointments={appointments}
//               consultations={consultations}
//               notify={notify}
//               onWhatsApp={openWhatsApp}
//             />
//           )}
//           {page === 'My Schedule' && <Schedule notify={notify} />}
//           {page === 'Doctor Verification' && (
//             <DoctorVerification
//               pending={doctorsPending}
//               approve={approveDoctor}
//               reject={id => { setDoctorsPending(v => v.filter(d => d.id !== id)); notify('Registration request rejected.'); }}
//               notify={notify}
//             />
//           )}
//           {page === 'User Management' && <UserManagement accounts={accounts} setAccounts={setAccounts} notify={notify} />}
//           {page === 'Master Data' && <MasterData specialties={specialties} setSpecialties={setSpecialties} notify={notify} />}
//           {page === 'Analytics' && <AdminOverview go={go} pending={doctorsPending} appointments={appointments} doctors={doctors} accounts={accounts} />}
//           {(page === 'Profile' || page === 'Settings') && (
//             <Profile user={currentUser} role={role} onSave={updateCurrentProfile} onLogout={() => setLogoutModal(true)} />
//           )}
//         </div>
//       </main>

//       {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}

//       {modal === 'booking' && selectedDoctor && (
//         <div className="modal-backdrop" onClick={() => setModal('')}>
//           <div className="modal" onClick={e => e.stopPropagation()}>
//             <div className="modal-head">
//               <div><span className="eyebrow">NEW APPOINTMENT</span><h2>Book a consultation</h2></div>
//               <button className="icon-button" onClick={() => setModal('')}><X size={19} /></button>
//             </div>
//             <div className="doctor-modal">
//               <Avatar initials={selectedDoctor.initials} color={selectedDoctor.color} />
//               <div><b>{selectedDoctor.name}</b><span>{selectedDoctor.specialty} · {selectedDoctor.hospital}</span></div>
//               <Badge tone="green">Verified</Badge>
//             </div>
//             <form onSubmit={confirmBooking} className="booking-form">
//               <label>Appointment type
//                 <select name="type"><option>Video consultation</option><option>WhatsApp online checkup</option><option>In-person visit</option></select>
//               </label>
//               <div className="form-grid">
//                 <label>Preferred date<input name="date" type="date" required min="2026-11-27" /></label>
//                 <label>Preferred time
//                   <select name="time">
//                     <option>10:00 AM</option><option>11:30 AM</option><option>2:00 PM</option><option>4:30 PM</option><option>6:00 PM</option>
//                   </select>
//                 </label>
//               </div>
//               <label>Reason for visit<textarea placeholder="Briefly describe what you would like to discuss..." rows="3" /></label>
//               <div className="modal-note"><ShieldCheck size={16} /> Your appointment details are kept private and secure.</div>
//               <button className="btn-primary full" type="submit">Confirm appointment <ArrowRight size={16} /></button>
//             </form>
//           </div>
//         </div>
//       )}

//       {modal === 'consult' && (
//         <NewConsultation
//           doctors={doctors}
//           defaultDoctor={consultTarget}
//           onSubmit={createConsultation}
//           onClose={() => { setModal(''); setConsultTarget(null); }}
//         />
//       )}

//       {videoCall && (
//         <div className="modal-backdrop" onClick={() => setVideoCall(null)}>
//           <div className="modal small-modal" onClick={e => e.stopPropagation()}>
//             <div className="modal-head">
//               <div><span className="eyebrow">VIDEO CONSULTATION</span><h2>{videoCall.name}</h2></div>
//               <button className="icon-button" onClick={() => setVideoCall(null)}><X size={18} /></button>
//             </div>
//             <div className="doctor-modal">
//               <Avatar initials={videoCall.initials} color={videoCall.color} />
//               <div><b>Demo Room Ready</b><span>Frontend preview only. A real video provider is needed for live calls.</span></div>
//               <Badge tone="green" dot>Live</Badge>
//             </div>
//             <div className="modal-actions">
//               <button className="btn-outline" onClick={() => setVideoCall(null)}>Close</button>
//               <button className="btn-danger" onClick={() => { setVideoCall(null); notify('Video call ended.'); }}>End call</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {logoutModal && (
//         <div className="modal-backdrop" onClick={() => setLogoutModal(false)}>
//           <div className="modal small-modal" onClick={e => e.stopPropagation()}>
//             <div className="modal-head">
//               <h2>Sign out?</h2>
//               <button className="icon-button" onClick={() => setLogoutModal(false)}><X size={18} /></button>
//             </div>
//             <p className="muted">You will be signed out of <b>{currentUser.name}</b> ({role}). You can sign back in or create a new account anytime.</p>
//             <div className="modal-actions">
//               <button className="btn-outline" onClick={() => setLogoutModal(false)}>Cancel</button>
//               <button className="btn-primary" onClick={performLogout}><LogOut size={14} /> Sign out</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function AuthScreen({ mode, setMode, theme, setTheme, specialties, onSignIn, onCreateAccount, onQuickDemo }) {
//   const [email, setEmail] = useState('muazzam@example.com');
//   const [password, setPassword] = useState('password123');
//   const [showPw, setShowPw] = useState(false);
//   const [error, setError] = useState('');

//   const [signupRole, setSignupRole] = useState('Patient');
//   const [name, setName] = useState('');
//   const [cnic, setCnic] = useState('');
//   const [whatsapp, setWhatsapp] = useState('');
//   const [phone, setPhone] = useState('');
//   const [city, setCity] = useState('');
//   const [specialty, setSpecialty] = useState('Cardiologist');
//   const [hospital, setHospital] = useState('');
//   const [experience, setExperience] = useState('');
//   const [fee, setFee] = useState('');

//   const submit = (e) => {
//     e.preventDefault();
//     setError('');
//     if (mode === 'signin') {
//       const err = onSignIn(email, password);
//       if (err) setError(err);
//     } else {
//       if (!name.trim() || !email.trim() || password.length < 6) {
//         setError('Please enter your full name, valid email, and a password of at least 6 characters.');
//         return;
//       }
//       if (!isValidCnic(cnic)) {
//         setError('Please enter your 13-digit CNIC number, e.g. 37301-1234567-1.');
//         return;
//       }
//       if (whatsapp.trim() && !normalizePhone(whatsapp)) {
//         setError('That WhatsApp number does not look valid. Use a format like +92 300 1234567.');
//         return;
//       }
//       const err = onCreateAccount({ name, cnic, email, password, role: signupRole, phone, whatsapp, city, specialty, hospital, experience, fee });
//       if (err) setError(err);
//     }
//   };

//   return (
//     <div className="auth-shell">
//       <div className="auth-topbar">
//         <div className="brand" style={{ padding: 0 }}>
//           <div className="brand-mark"><HeartPulse size={22} /></div>
//           <div><b>Med<span>Connect</span></b><small>HEALTHCARE, CONNECTED</small></div>
//         </div>
//         <ThemePalette theme={theme} setTheme={setTheme} />
//       </div>

//       <div className="auth-card">
//         <div className="auth-left">
//           <div>
//             <span className="banner-kicker"><Heart size={13} /> DIGITAL HEALTHCARE PORTAL</span>
//             <h1>Your care team, records, and consultations <span>in one place.</span></h1>
//             <p>Switch themes anytime, create a Patient, Doctor, or Admin account, and explore the full interactive MedConnect interface.</p>
//           </div>
//           <div className="auth-features">
//             <div className="auth-feature">
//               <div className="auth-feature-icon"><Stethoscope size={16} /></div>
//               <div><b>Find Verified Specialists</b><small>Search by city, hospital, and real-time availability</small></div>
//             </div>
//             <div className="auth-feature">
//               <div className="auth-feature-icon"><ShieldCheck size={16} /></div>
//               <div><b>Consent-First Health Records</b><small>You control which doctors can view your history</small></div>
//             </div>
//             <div className="auth-feature">
//               <div className="auth-feature-icon"><Sparkles size={16} /></div>
//               <div><b>AI Health Assistant</b><small>Prepare questions and understand lab reports</small></div>
//             </div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-tabs">
//             <button type="button" className={mode === 'signin' ? 'active' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button>
//             <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); setEmail(''); setPassword(''); }}>Create account</button>
//           </div>

//           <h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2>
//           <p className="auth-sub">
//             {mode === 'signin'
//               ? 'Sign in with your MedConnect account or use a quick demo role.'
//               : 'Set up a new local account — saved right in your browser.'}
//           </p>

//           {mode === 'signup' && (
//             <div className="role-pills">
//               {['Patient', 'Doctor', 'Administrator'].map(r => (
//                 <button key={r} type="button" className={`role-pill ${signupRole === r ? 'active' : ''}`} onClick={() => setSignupRole(r)}>
//                   {r === 'Patient' && <User size={13} />}
//                   {r === 'Doctor' && <Stethoscope size={13} />}
//                   {r === 'Administrator' && <Shield size={13} />}
//                   {r}
//                 </button>
//               ))}
//             </div>
//           )}

//           <form className="auth-form" onSubmit={submit}>
//             {mode === 'signup' && (
//               <label>Full name
//                 <input value={name} onChange={e => setName(e.target.value)} placeholder={signupRole === 'Doctor' ? 'Dr. Ali Raza' : 'Your full name'} required />
//               </label>
//             )}

//             {mode === 'signup' && (
//               <label>CNIC number
//                 <input value={cnic} onChange={e => setCnic(formatCnic(e.target.value))} placeholder="37301-1234567-1" inputMode="numeric" maxLength={15} autoComplete="off" required />
//                 <small className="field-hint">13 digits. Used to identify your health file. It is hidden (masked) from most screens.</small>
//               </label>
//             )}

//             <label>Email address
//               <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" required />
//             </label>

//             <label>Password
//               <div className="pw-wrap">
//                 <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 characters" required />
//                 <button type="button" className="pw-toggle" onClick={() => setShowPw(v => !v)} aria-label="Toggle password">
//                   {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
//                 </button>
//               </div>
//             </label>

//             {mode === 'signup' && (
//               <>
//                 <div className="form-grid">
//                   <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 0000000" /></label>
//                   <label>City<input value={city} onChange={e => setCity(e.target.value)} placeholder="Islamabad" /></label>
//                 </div>
//                 <label>WhatsApp number (for online checkups)
//                   <input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="Leave empty to use your phone number" inputMode="tel" />
//                 </label>
//                 {signupRole === 'Doctor' && (
//                   <>
//                     <div className="form-grid">
//                       <label>Specialization
//                         <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
//                           {specialties.slice(1).map(s => <option key={s}>{s}</option>)}
//                         </select>
//                       </label>
//                       <label>Consultation fee<input value={fee} onChange={e => setFee(e.target.value)} placeholder="Rs. 1,500" /></label>
//                     </div>
//                     <div className="form-grid">
//                       <label>Hospital / Clinic<input value={hospital} onChange={e => setHospital(e.target.value)} placeholder="Shifa International" /></label>
//                       <label>Experience<input value={experience} onChange={e => setExperience(e.target.value)} placeholder="6 years" /></label>
//                     </div>
//                   </>
//                 )}
//               </>
//             )}

//             {error && <div className="auth-error"><AlertCircle size={14} />{error}</div>}

//             <button className="btn-primary full" type="submit">
//               {mode === 'signin' ? 'Sign in to workspace' : `Create ${signupRole} account`} <ArrowRight size={15} />
//             </button>
//           </form>

//           <div className="demo-quick">
//             <span>QUICK DEMO ACCESS (NO BACKEND NEEDED)</span>
//             <div className="demo-quick-row">
//               <button type="button" onClick={() => onQuickDemo('Patient')}>Patient Demo</button>
//               <button type="button" onClick={() => onQuickDemo('Doctor')}>Doctor Demo</button>
//               <button type="button" onClick={() => onQuickDemo('Administrator')}>Admin Demo</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function PageHeading({ eyebrow, title, description, action }) {
//   return (
//     <div className="page-heading">
//       <div>
//         <div className="eyebrow">{eyebrow}</div>
//         <h1>{title}</h1>
//         <p>{description}</p>
//       </div>
//       {action}
//     </div>
//   );
// }

// function PatientOverview({ user, go, appointments, records, doctors, bookDoctor, consultDoctor, whatsappDoctor }) {
//   const firstName = (user?.name || 'Patient').split(' ')[0];
//   return (
//     <>
//       <PageHeading
//         eyebrow="FRIDAY, NOVEMBER 27, 2026"
//         title={`Good evening, ${firstName} 👋`}
//         description="Here's what's happening with your health today."
//         action={<button className="btn-primary" onClick={() => go('Find a Doctor')}><Plus size={16} /> Book an appointment</button>}
//       />
//       <div className="welcome-banner">
//         <div className="welcome-copy">
//           <span className="banner-kicker"><Heart size={13} /> YOUR HEALTH, ALL IN ONE PLACE</span>
//           <h2>Better care starts with<br /><em>being connected.</em></h2>
//           <p>Keep your health records close, stay in touch with your doctors, and take charge of your wellbeing.</p>
//           <button className="banner-btn" onClick={() => go('Medical Records')}>Explore health records <ArrowRight size={15} /></button>
//         </div>
//         <div className="banner-art">
//           <div className="art-circle circle-one" />
//           <div className="art-circle circle-two" />
//           <div className="art-card">
//             <div className="art-heart"><HeartPulse size={31} /></div>
//             <div><b>Health overview</b><small>All looking good</small></div>
//             <Badge tone="green">Healthy</Badge>
//           </div>
//           <div className="art-float"><Activity size={17} /><span><b>98%</b><small>Health score</small></span></div>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <Stat label="Upcoming appointments" value={appointments.filter(a => a.status !== 'Cancelled').length} change="Stay on track" icon={CalendarDays} />
//         <Stat label="Medical records" value={records.length.toString().padStart(2, '0')} change="All in one place" icon={FileText} tone="blue" />
//         <Stat label="Connected doctors" value={doctors.length.toString().padStart(2, '0')} change="Care team" icon={Stethoscope} tone="purple" />
//         <Stat label="Health profile" value="92%" change="Almost complete" icon={HeartPulse} tone="peach" />
//       </div>

//       <div className="dashboard-grid">
//         <section className="panel appointments-panel">
//           <div className="panel-heading">
//             <div><h3>Upcoming appointments</h3><p>Your next visits and consultations</p></div>
//             <button className="text-link" onClick={() => go('Appointments')}>View all <ArrowRight size={14} /></button>
//           </div>
//           {appointments.slice(0, 3).map(a => <AppointmentRow key={a.id} a={a} />)}
//           <button className="panel-footer-link" onClick={() => go('Appointments')}>See appointment history <ArrowRight size={14} /></button>
//         </section>
//         <section className="panel quick-panel">
//           <div className="panel-heading"><div><h3>Quick actions</h3><p>What would you like to do?</p></div></div>
//           <div className="quick-grid">
//             <QuickAction icon={Search} title="Find a doctor" desc="Browse specialists" onClick={() => go('Find a Doctor')} tone="mint" />
//             <QuickAction icon={CloudUpload} title="Upload a report" desc="Add a medical file" onClick={() => go('Medical Records')} tone="blue" />
//             <QuickAction icon={MessageCircle} title="Consult online" desc="Talk to your doctor" onClick={() => go('Online Consultation')} tone="purple" />
//             <QuickAction icon={Sparkles} title="Ask AI assistant" desc="Get health guidance" onClick={() => go('AI Health Assistant')} tone="peach" />
//           </div>
//         </section>
//       </div>

//       <section className="panel recommended-panel">
//         <div className="panel-heading">
//           <div><h3>Recommended doctors</h3><p>Connect with trusted healthcare professionals</p></div>
//           <button className="text-link" onClick={() => go('Find a Doctor')}>Explore doctors <ArrowRight size={14} /></button>
//         </div>
//         <div className="doctor-mini-grid">
//           {doctors.slice(0, 3).map(d => <DoctorCard key={d.id} doctor={d} onBook={() => bookDoctor(d)} onConsult={() => consultDoctor(d)} onWhatsApp={() => whatsappDoctor(d)} />)}
//         </div>
//       </section>
//     </>
//   );
// }

// function QuickAction({ icon: Icon, title, desc, onClick, tone }) {
//   return (
//     <button className="quick-action" onClick={onClick}>
//       <span className={`quick-icon ${tone}`}><Icon size={18} /></span>
//       <span><b>{title}</b><small>{desc}</small></span>
//       <ChevronRight size={16} />
//     </button>
//   );
// }

// function AppointmentRow({ a }) {
//   const tone = a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber';
//   return (
//     <div className="appointment-row">
//       <Avatar initials={a.initials} color={a.color} />
//       <div className="appointment-info"><b>{a.doctor}</b><span>{a.specialty}</span></div>
//       <div className="appointment-date"><b>{a.date}</b><span><Clock size={12} />{a.time}</span></div>
//       <Badge tone={tone} dot>{a.status}</Badge>
//     </div>
//   );
// }

// function DoctorCard({ doctor: d, onBook, onConsult, onWhatsApp }) {
//   return (
//     <div className="doctor-card">
//       <div className="doctor-card-top">
//         <Avatar initials={d.initials} color={d.color} size="lg" />
//         <div className="doctor-rating">★ {d.rating}</div>
//       </div>
//       <b className="doctor-name">{d.name}</b>
//       <span className="doctor-specialty">{d.specialty}</span>
//       <div className="doctor-location"><MapPin size={13} />{d.city} · {d.hospital}</div>
//       <div className="doctor-card-bottom">
//         <div><b>{d.fee}</b><small>per consultation</small></div>
//         <button className="btn-small" onClick={onBook}>Book now</button>
//       </div>
//       {(onConsult || onWhatsApp) && (
//         <div className="doctor-card-actions">
//           {onConsult && <button type="button" className="btn-outline btn-xs" onClick={onConsult}><Video size={12} /> Consult online</button>}
//           {onWhatsApp && <button type="button" className="btn-whatsapp btn-xs" onClick={onWhatsApp}><MessageCircle size={12} /> WhatsApp</button>}
//         </div>
//       )}
//     </div>
//   );
// }

// function DoctorDirectory({
//   doctors, specialties, query, setQuery, city, setCity, specialty, setSpecialty,
//   availabilityOnly, setAvailabilityOnly, bookDoctor, consultDoctor, whatsappDoctor, locationQuery, setLocationQuery,
//   placeResults, placeLoading, placeError, handlePlaceSearch, choosePlace, selectedPlace, detectLocation
// }) {
//   return (
//     <>
//       <PageHeading eyebrow="CARE THAT COMES TO YOU" title="Find your doctor" description="Discover trusted specialists and book an appointment that works for you." />
//       <div className="location-search-panel">
//         <div className="location-search-copy">
//           <div className="location-icon"><MapPinned size={20} /></div>
//           <div><b>Search for a place</b><p>Enter a city, area, hospital, or landmark to find healthcare near that location.</p></div>
//         </div>
//         <form className="location-form" onSubmit={handlePlaceSearch}>
//           <div className="location-input">
//             <MapPin size={17} />
//             <input value={locationQuery} onChange={e => setLocationQuery(e.target.value)} placeholder="Type a place e.g. Islamabad, Attock, Shifa Hospital" />
//             <button type="button" className="locate-btn" onClick={detectLocation} title="Use my location"><Navigation size={16} /></button>
//           </div>
//           <button className="btn-primary" type="submit" disabled={placeLoading}>
//             {placeLoading ? 'Searching...' : 'Search place'} <Search size={15} />
//           </button>
//         </form>
//         {placeError && <div className="inline-error"><AlertCircle size={14} />{placeError}</div>}
//         {placeResults.length > 0 && (
//           <div className="place-results">
//             {placeResults.map(p => (
//               <button key={p.place_id} type="button" onClick={() => choosePlace(p)}>
//                 <MapPin size={15} /><span>{p.display_name}</span><ChevronRight size={14} />
//               </button>
//             ))}
//           </div>
//         )}
//         {selectedPlace && <div className="selected-place"><CheckCircle2 size={14} /> Selected place: <b>{selectedPlace.display_name}</b></div>}
//       </div>

//       <div className="directory-toolbar">
//         <div className="directory-search">
//           <Search size={17} />
//           <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search doctor, hospital or specialty..." />
//         </div>
//         <div className="select-wrap"><MapPin size={15} /><input value={city} onChange={e => setCity(e.target.value)} placeholder="City" /></div>
//         <div className="select-wrap">
//           <Stethoscope size={15} />
//           <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
//             {specialties.map(s => <option key={s}>{s}</option>)}
//           </select>
//           <ChevronDown size={13} />
//         </div>
//         <label className="available-toggle">
//           <input type="checkbox" checked={availabilityOnly} onChange={e => setAvailabilityOnly(e.target.checked)} />
//           <span className="fake-check"><Check size={12} /></span>Available now
//         </label>
//       </div>

//       <div className="directory-heading">
//         <div><b>{doctors.length} doctors found</b><span> · Verified healthcare professionals</span></div>
//       </div>

//       <div className="doctor-results">
//         {doctors.map(d => (
//           <div className="doctor-result" key={d.id}>
//             <Avatar initials={d.initials} color={d.color} size="xl" />
//             <div className="doctor-result-main">
//               <div className="doctor-result-title"><b>{d.name}</b><Badge tone="green"><ShieldCheck size={11} /> Verified</Badge></div>
//               <span className="doctor-result-specialty">{d.specialty} <i>·</i> {d.experience} experience</span>
//               <span className="doctor-result-location"><Hospital size={13} />{d.hospital} <i>·</i> <MapPin size={13} />{d.city}</span>
//               <span className="doctor-next"><Clock size={13} /> Next available: {d.next}</span>
//             </div>
//             <div className="doctor-result-side">
//               <b>★ {d.rating}</b>
//               <strong>{d.fee}</strong>
//               <small>per consultation</small>
//               <button className="btn-primary" onClick={() => bookDoctor(d)}>Book appointment <ArrowRight size={14} /></button>
//               <div className="result-actions">
//                 <button type="button" className="btn-outline btn-xs" onClick={() => consultDoctor(d)}><Video size={12} /> Consult online</button>
//                 <button type="button" className="btn-whatsapp btn-xs" onClick={() => whatsappDoctor(d)}><MessageCircle size={12} /> WhatsApp</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       {doctors.length === 0 && (
//         <div className="empty-state">
//           <Search size={28} /><h3>No doctors match your filters</h3>
//           <p>Try changing your city, specialty, or search terms.</p>
//         </div>
//       )}
//     </>
//   );
// }

// function Appointments({ appointments, setAppointments, role, go, notify }) {
//   const [statusFilter, setStatusFilter] = useState('All');
//   const shown = useMemo(
//     () => statusFilter === 'All' ? appointments : appointments.filter(a => a.status === statusFilter),
//     [appointments, statusFilter]
//   );

//   const updateStatus = (id, status) => {
//     setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
//     notify(`Appointment marked as ${status}.`);
//   };

//   return (
//     <>
//       <PageHeading
//         eyebrow="YOUR CARE SCHEDULE"
//         title={role === 'Patient' ? 'Appointments' : 'Appointment management'}
//         description="Keep track of upcoming visits, consultations, and appointment history."
//         action={<button className="btn-primary" onClick={() => go(role === 'Patient' ? 'Find a Doctor' : 'My Schedule')}><Plus size={16} /> New appointment</button>}
//       />
//       <div className="stats-grid compact-stats">
//         <Stat label="Total appointments" value={appointments.length} icon={CalendarDays} />
//         <Stat label="Confirmed" value={appointments.filter(a => a.status === 'Confirmed').length} icon={CheckCircle2} tone="blue" />
//         <Stat label="Pending requests" value={appointments.filter(a => a.status === 'Pending').length} icon={Clock} tone="peach" />
//         <Stat label="Completed" value={appointments.filter(a => a.status === 'Completed').length + 8} icon={ClipboardList} tone="purple" />
//       </div>

//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>All appointments</h3><p>Your scheduled consultations and visits</p></div>
//           <select className="simple-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
//             <option>All</option>
//             <option>Confirmed</option>
//             <option>Pending</option>
//             <option>Completed</option>
//             <option>Cancelled</option>
//           </select>
//         </div>
//         <div className="table-scroll">
//           <table>
//             <thead>
//               <tr><th>DOCTOR</th><th>DATE & TIME</th><th>CONSULTATION</th><th>STATUS</th><th>ACTION</th></tr>
//             </thead>
//             <tbody>
//               {shown.map(a => (
//                 <tr key={a.id}>
//                   <td>
//                     <div className="table-person">
//                       <Avatar initials={a.initials} color={a.color} size="sm" />
//                       <span><b>{a.doctor}</b><small>{a.specialty}</small></span>
//                     </div>
//                   </td>
//                   <td><b>{a.date}</b><small className="table-sub">{a.time}</small></td>
//                   <td>{a.type}</td>
//                   <td>
//                     <Badge tone={a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber'} dot>
//                       {a.status}
//                     </Badge>
//                   </td>
//                   <td>
//                     <div className="table-actions-row">
//                       {role === 'Doctor' && a.status === 'Pending' && (
//                         <button className="table-action" onClick={() => updateStatus(a.id, 'Confirmed')}><Check size={14} /> Confirm</button>
//                       )}
//                       {a.type === 'Video consultation' && a.status === 'Confirmed' && (
//                         <button className="table-action" onClick={() => go(role === 'Doctor' ? 'Consultations' : 'Online Consultation')}><Video size={14} /> Join</button>
//                       )}
//                       {a.status !== 'Cancelled' && a.status !== 'Completed' && (
//                         <button className="table-action danger" onClick={() => updateStatus(a.id, 'Cancelled')}><X size={14} /> Cancel</button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </section>
//     </>
//   );
// }

// function MedicalRecords({ records, setRecords, uploadRecord, role, notify }) {
//   const [query, setQuery] = useState('');
//   const [cat, setCat] = useState('All record types');

//   const filtered = useMemo(() => records.filter(r =>
//     (!query || `${r.title} ${r.doctor} ${r.category}`.toLowerCase().includes(query.toLowerCase())) &&
//     (cat === 'All record types' || r.category === cat)
//   ), [records, query, cat]);

//   const exportRecords = () => {
//     const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'medconnect-records.json';
//     a.click();
//     URL.revokeObjectURL(url);
//     notify('Records exported as JSON.');
//   };

//   return (
//     <>
//       <PageHeading
//         eyebrow="YOUR PERSONAL HEALTH LIBRARY"
//         title={role === 'Doctor' ? 'Patient medical records' : 'Medical records'}
//         description="Your medical reports, prescriptions, and test results — organized and accessible in one place."
//         action={<label className="btn-primary upload-btn"><CloudUpload size={16} /> Upload records<input type="file" accept=".pdf,image/*" multiple onChange={uploadRecord} hidden /></label>}
//       />
//       <div className="record-notice">
//         <ShieldCheck size={18} />
//         <div><b>Your records are private and secure</b><span>Only you and doctors you authorize can access your medical information.</span></div>
//       </div>
//       <div className="record-filter-row">
//         <div className="directory-search"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your records..." /></div>
//         <select className="simple-select" value={cat} onChange={e => setCat(e.target.value)}>
//           <option>All record types</option><option>Lab result</option><option>Doctor report</option><option>Prescription</option><option>Imaging</option>
//         </select>
//       </div>
//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>All health documents <span className="count-pill">{filtered.length}</span></h3><p>Files you've uploaded or received from your doctors</p></div>
//           <button className="btn-outline" onClick={exportRecords}><ArrowDownToLine size={14} /> Export history</button>
//         </div>
//         <div className="record-list">
//           {filtered.map(r => (
//             <div className="record-row" key={r.id}>
//               <div className={`file-icon ${r.color}`}><FileText size={20} /></div>
//               <div className="record-main"><b>{r.title}</b><span>{r.category} · {r.date}</span></div>
//               <div className="record-doctor">{r.doctor}</div>
//               <div className="record-size">{r.type} · {r.size}</div>
//               <button className="icon-button" title="Download summary" onClick={() => notify(`Prepared ${r.title} for download.`)}><ArrowDownToLine size={17} /></button>
//               <button className="icon-button" title="Remove" onClick={() => { setRecords(v => v.filter(x => x.id !== r.id)); notify('Record removed.'); }}><Trash2 size={16} /></button>
//             </div>
//           ))}
//         </div>
//         <div className="record-bottom"><span>Showing {filtered.length} documents</span><span>Supported formats: PDF, JPG, PNG</span></div>
//       </section>
//       <div className="upload-drop">
//         <CloudUpload size={24} />
//         <b>Have a new report?</b>
//         <span>Upload lab results, prescriptions, or medical images to keep your health history up to date.</span>
//         <label className="btn-outline">Choose files<input type="file" accept=".pdf,image/*" multiple onChange={uploadRecord} hidden /></label>
//       </div>
//     </>
//   );
// }

// function Privacy({ consent, setConsent, notify }) {
//   return (
//     <>
//       <PageHeading eyebrow="YOUR DATA, YOUR DECISION" title="Access & privacy" description="You are in control of which doctors can view your medical history." />
//       <div className="privacy-hero">
//         <div className="privacy-shield"><ShieldCheck size={27} /></div>
//         <div><h3>Your health data belongs to you.</h3><p>Grant access only to doctors involved in your care. You can revoke permissions at any time.</p></div>
//         <Badge tone="green">Protected</Badge>
//       </div>
//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>Doctors with access</h3><p>Review and manage your active medical record permissions.</p></div>
//           <Badge tone="blue">{consent.filter(c => c.active).length} active permissions</Badge>
//         </div>
//         {consent.map((c, i) => (
//           <div className="consent-row" key={i}>
//             <Avatar initials={c.doctor.split(' ').slice(1).map(x => x[0]).join('')} color={i ? 'blue' : 'mint'} />
//             <div className="consent-info"><b>{c.doctor}</b><span>{c.specialty} · {c.access}</span><small>Access expires {c.expires}</small></div>
//             <Badge tone={c.active ? 'green' : 'gray'} dot>{c.active ? 'Active' : 'Revoked'}</Badge>
//             <button
//               className={c.active ? 'btn-danger' : 'btn-outline'}
//               onClick={() => {
//                 setConsent(v => v.map((x, j) => i === j ? { ...x, active: !x.active } : x));
//                 notify(c.active ? `Revoked access for ${c.doctor}.` : `Restored access for ${c.doctor}.`);
//               }}
//             >
//               {c.active ? 'Revoke access' : 'Restore access'}
//             </button>
//           </div>
//         ))}
//       </section>
//       <div className="privacy-footnote"><LockKeyhole size={17} /><p><b>Access activity is logged.</b> MedConnect records when authorized doctors access your health documents to support transparency and accountability.</p></div>
//     </>
//   );
// }

// function AIAssistant({ messages, input, setInput, send, loading }) {
//   return (
//     <>
//       <PageHeading eyebrow="MEDCONNECT INTELLIGENCE" title="AI health assistant" description="A helpful place to ask general health questions and understand health information." />
//       <div className="ai-disclaimer"><AlertCircle size={17} /><span><b>Important:</b> AI responses are informational only, may be inaccurate, and do not replace diagnosis or treatment from a qualified healthcare professional. For emergencies, contact local emergency services.</span></div>
//       <div className="ai-layout">
//         <section className="panel ai-chat-panel">
//           <div className="ai-chat-head">
//             <div className="ai-avatar"><Sparkles size={20} /></div>
//             <div><b>MedConnect AI</b><span><i /> Assistant is ready</span></div>
//             <Badge tone="blue">AI ASSISTANT</Badge>
//           </div>
//           <div className="ai-messages">
//             {messages.map((m, i) => (
//               <div className={`ai-message ${m.role}`} key={i}>
//                 {m.role === 'assistant' && <div className="ai-message-icon"><Bot size={15} /></div>}
//                 <div className="ai-bubble">{m.content}</div>
//               </div>
//             ))}
//             {loading && <div className="ai-message assistant"><div className="ai-message-icon"><Bot size={15} /></div><div className="ai-bubble typing"><i /><i /><i /></div></div>}
//           </div>
//           <form className="ai-compose" onSubmit={send}>
//             <textarea rows="1" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a health question..." onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(e); } }} />
//             <button type="submit" disabled={!input.trim() || loading}><Send size={17} /></button>
//             <small>AI can make mistakes. Verify important information with your doctor.</small>
//           </form>
//         </section>
//         <aside className="ai-side">
//           <div className="panel ai-tips">
//             <div className="ai-side-icon"><Sparkles size={19} /></div>
//             <h3>What can I help with?</h3>
//             <p>Try asking me about:</p>
//             {['What does a CBC blood test measure?', 'How can I prepare for a cardiologist visit?', 'What questions should I ask my doctor?', 'Explain common blood pressure terms'].map(t => (
//               <button key={t} onClick={() => setInput(t)}>{t}<ArrowRight size={13} /></button>
//             ))}
//           </div>
//           <div className="ai-safety"><ShieldCheck size={17} /><b>Your privacy matters</b><p>Do not share passwords, identity numbers, or sensitive personal details in chat.</p></div>
//         </aside>
//       </div>
//     </>
//   );
// }

// function DoctorOverview({ user, go, appointments }) {
//   return (
//     <>
//       <PageHeading
//         eyebrow="DOCTOR WORKSPACE"
//         title={`Welcome back, ${user?.name || 'Dr. Ayesha'}`}
//         description="Here's your practice overview for today."
//         action={<button className="btn-primary" onClick={() => go('My Schedule')}><Calendar size={16} /> Manage schedule</button>}
//       />
//       <div className="stats-grid">
//         <Stat label="Today's appointments" value={appointments.length.toString().padStart(2, '0')} change="2 more than yesterday" icon={CalendarDays} />
//         <Stat label="Total patients" value="246" change="12 new this month" icon={Users} tone="blue" />
//         <Stat label="Pending requests" value={appointments.filter(a => a.status === 'Pending').length.toString().padStart(2, '0')} change="Needs your attention" icon={Clock} tone="peach" />
//         <Stat label="Patient rating" value="4.9/5" change="Excellent feedback" icon={Heart} tone="purple" />
//       </div>
//       <div className="dashboard-grid">
//         <section className="panel">
//           <div className="panel-heading"><div><h3>Today's schedule</h3><p>Your upcoming patient appointments</p></div><button className="text-link" onClick={() => go('My Appointments')}>View calendar <ArrowRight size={14} /></button></div>
//           {appointments.slice(0, 3).map(a => <AppointmentRow key={a.id} a={a} />)}
//         </section>
//         <section className="panel quick-panel">
//           <div className="panel-heading"><div><h3>Clinical workspace</h3><p>Common tasks and tools</p></div></div>
//           <div className="quick-grid">
//             <QuickAction icon={Database} title="Patient data" desc="All patient files" onClick={() => go('Patient Data')} tone="mint" />
//             <QuickAction icon={FileText} title="Patient records" desc="Consented health files" onClick={() => go('Patient Records')} tone="blue" />
//             <QuickAction icon={MessageCircle} title="Consultations" desc="Open patient chats" onClick={() => go('Consultations')} tone="purple" />
//             <QuickAction icon={Clock} title="My schedule" desc="Manage availability" onClick={() => go('My Schedule')} tone="peach" />
//           </div>
//         </section>
//       </div>
//       <section className="panel doctor-reminder"><ShieldCheck size={20} /><div><b>Patient consent is required before viewing medical history</b><span>Only access records for patients who have granted you permission.</span></div></section>
//     </>
//   );
// }

// function AdminOverview({ go, pending, appointments, doctors, accounts }) {
//   return (
//     <>
//       <PageHeading
//         eyebrow="PLATFORM CONTROL CENTRE"
//         title="Administrator overview"
//         description="Monitor MedConnect activity and manage your healthcare network."
//         action={<button className="btn-primary" onClick={() => go('Doctor Verification')}><UserCheck size={16} /> Review applications</button>}
//       />
//       <div className="stats-grid">
//         <Stat label="Registered users" value={accounts.length} change="Live accounts" icon={Users} />
//         <Stat label="Verified doctors" value={doctors.length} change="Active directory" icon={Stethoscope} tone="blue" />
//         <Stat label="Appointments" value={appointments.length + 1240} change="Across all cities" icon={CalendarDays} tone="purple" />
//         <Stat label="Pending verifications" value={pending.length.toString().padStart(2, '0')} change="Requires review" icon={ShieldCheck} tone="peach" />
//       </div>
//       <div className="dashboard-grid">
//         <section className="panel">
//           <div className="panel-heading"><div><h3>Doctor verification queue</h3><p>Review new doctor registration requests</p></div><button className="text-link" onClick={() => go('Doctor Verification')}>View all <ArrowRight size={14} /></button></div>
//           {pending.length ? pending.map(d => (
//             <div className="appointment-row" key={d.id}>
//               <Avatar initials={d.initials} color="blue" />
//               <div className="appointment-info"><b>{d.name}</b><span>{d.specialty} · {d.city}</span></div>
//               <Badge tone="amber">Pending</Badge>
//             </div>
//           )) : <div className="empty-inline">No pending doctor applications.</div>}
//         </section>
//         <section className="panel">
//           <div className="panel-heading"><div><h3>Platform overview</h3><p>Account and master data management</p></div></div>
//           <div className="admin-shortcuts">
//             <QuickAction icon={Users} title="User management" desc="Manage patient and doctor accounts" onClick={() => go('User Management')} tone="mint" />
//             <QuickAction icon={Hospital} title="Master data" desc="Cities, hospitals, specializations" onClick={() => go('Master Data')} tone="blue" />
//             <QuickAction icon={Activity} title="Analytics" desc="Usage and appointment statistics" onClick={() => go('Analytics')} tone="purple" />
//           </div>
//         </section>
//       </div>
//     </>
//   );
// }

// function DoctorVerification({ pending, approve, reject, notify }) {
//   return (
//     <>
//       <PageHeading eyebrow="ADMINISTRATION" title="Doctor verification" description="Verify professional credentials before activating doctor accounts." />
//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>Registration requests <span className="count-pill">{pending.length}</span></h3><p>Review submitted doctor credentials and details.</p></div>
//           <Badge tone="amber">{pending.length} pending</Badge>
//         </div>
//         {pending.length ? pending.map(d => (
//           <div className="verification-row" key={d.id}>
//             <Avatar initials={d.initials} color="blue" />
//             <div className="verification-info"><b>{d.name}</b><span>{d.specialty} · {d.city}</span><small>Submitted {d.submitted} · Credentials awaiting review</small></div>
//             <button className="btn-outline" onClick={() => notify(`Verified PMDC license preview for ${d.name}.`)}>View credentials <Eye size={14} /></button>
//             <button className="btn-danger" onClick={() => reject(d.id)}>Reject</button>
//             <button className="btn-primary" onClick={() => approve(d.id)}><Check size={15} /> Approve</button>
//           </div>
//         )) : (
//           <div className="empty-state"><CheckCircle2 size={28} /><h3>You're all caught up</h3><p>There are no doctor applications waiting for review.</p></div>
//         )}
//       </section>
//     </>
//   );
// }

// function Schedule({ notify }) {
//   const defaultDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, i) => ({
//     day, enabled: i < 6, start: '09:00', end: '17:00'
//   }));
//   const [days, setDays] = useState(() => readStorage('medconnect_schedule', defaultDays));

//   const save = () => {
//     writeStorage('medconnect_schedule', days);
//     notify('Your schedule changes have been saved.');
//   };

//   return (
//     <>
//       <PageHeading
//         eyebrow="AVAILABILITY MANAGEMENT"
//         title="My schedule"
//         description="Set your consultation hours and manage the time slots patients can book."
//         action={<button className="btn-primary" onClick={save}>Save changes</button>}
//       />
//       <section className="panel schedule-panel">
//         <h3>Weekly availability</h3>
//         <p>Choose the days and hours you are available for appointments.</p>
//         {days.map((d, i) => (
//           <div className="schedule-day" key={d.day}>
//             <label>
//               <input type="checkbox" checked={d.enabled} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, enabled: e.target.checked } : x))} />
//               <b>{d.day}</b>
//             </label>
//             <span>
//               {!d.enabled ? 'Unavailable' : (
//                 <>
//                   <input type="time" value={d.start} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, start: e.target.value } : x))} />
//                   {' to '}
//                   <input type="time" value={d.end} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, end: e.target.value } : x))} />
//                 </>
//               )}
//             </span>
//           </div>
//         ))}
//       </section>
//     </>
//   );
// }

// function UserManagement({ accounts, setAccounts, notify }) {
//   const [q, setQ] = useState('');
//   const filtered = accounts.filter(a => !q || `${a.name} ${a.email} ${a.role}`.toLowerCase().includes(q.toLowerCase()));

//   const toggleStatus = (id) => {
//     setAccounts(prev => prev.map(a => a.id === id ? { ...a, status: a.status === 'Active' ? 'Suspended' : 'Active' } : a));
//     notify('User account status updated.');
//   };

//   return (
//     <>
//       <PageHeading eyebrow="ADMINISTRATION" title="User management" description="View, manage, suspend, or activate patient and doctor accounts." />
//       <div className="stats-grid compact-stats">
//         <Stat label="All users" value={accounts.length} icon={Users} />
//         <Stat label="Patients" value={accounts.filter(a => a.role === 'Patient').length} icon={User} tone="blue" />
//         <Stat label="Doctors" value={accounts.filter(a => a.role === 'Doctor').length} icon={Stethoscope} tone="purple" />
//         <Stat label="Suspended" value={accounts.filter(a => a.status === 'Suspended').length} icon={Shield} tone="peach" />
//       </div>
//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>Registered accounts</h3><p>Live accounts in this browser session</p></div>
//           <div className="directory-search compact"><Search size={15} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search users..." /></div>
//         </div>
//         <div className="table-scroll">
//           <table>
//             <thead><tr><th>USER</th><th>ROLE</th><th>JOINED</th><th>STATUS</th><th>MANAGE</th></tr></thead>
//             <tbody>
//               {filtered.map(u => (
//                 <tr key={u.id}>
//                   <td>
//                     <div className="table-person">
//                       <Avatar initials={getInitials(u.name)} size="sm" />
//                       <span><b>{u.name}</b><small>{u.email} · CNIC {maskCnic(u.cnic)}</small></span>
//                     </div>
//                   </td>
//                   <td>{u.role}</td>
//                   <td>{u.joined}</td>
//                   <td><Badge tone={u.status === 'Active' ? 'green' : 'red'} dot>{u.status}</Badge></td>
//                   <td>
//                     <button className={`table-action ${u.status === 'Active' ? 'danger' : ''}`} onClick={() => toggleStatus(u.id)}>
//                       {u.status === 'Active' ? 'Suspend' : 'Activate'}
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </section>
//     </>
//   );
// }

// function MasterData({ specialties, setSpecialties, notify }) {
//   const [cities, setCities] = useState(['Islamabad', 'Rawalpindi', 'Attock', 'Peshawar', 'Lahore', 'Karachi']);
//   const [newCity, setNewCity] = useState('');
//   const [newSpec, setNewSpec] = useState('');
//   const [hospitals, setHospitals] = useState(['Shifa International Hospital', 'Maryam Memorial Hospital', 'Kulsum International Hospital', 'DHQ Hospital Attock', 'Rehman Medical Institute']);
//   const [newHosp, setNewHosp] = useState('');

//   return (
//     <>
//       <PageHeading eyebrow="PLATFORM CONFIGURATION" title="Master data" description="Maintain the cities, specializations, and hospitals available across MedConnect." />
//       <div className="master-grid">
//         <section className="panel master-panel">
//           <div className="panel-heading"><div><h3><MapPin size={17} /> Supported cities</h3><p>Locations for doctor discovery</p></div><Badge tone="blue">{cities.length}</Badge></div>
//           <form className="master-add" onSubmit={e => { e.preventDefault(); if (newCity.trim()) { setCities(v => [...v, newCity.trim()]); setNewCity(''); notify('City added.'); } }}>
//             <input value={newCity} onChange={e => setNewCity(e.target.value)} placeholder="Add a city..." />
//             <button className="btn-primary"><Plus size={15} /> Add</button>
//           </form>
//           {cities.map(c => <div className="master-item" key={c}>{c}<button className="icon-button" onClick={() => setCities(v => v.filter(x => x !== c))}><Trash2 size={15} /></button></div>)}
//         </section>

//         <section className="panel master-panel">
//           <div className="panel-heading"><div><h3><Stethoscope size={17} /> Specializations</h3><p>Medical disciplines in the directory</p></div><Badge tone="blue">{specialties.length - 1}</Badge></div>
//           <form className="master-add" onSubmit={e => { e.preventDefault(); if (newSpec.trim()) { setSpecialties(v => [...v, newSpec.trim()]); setNewSpec(''); notify('Specialization added.'); } }}>
//             <input value={newSpec} onChange={e => setNewSpec(e.target.value)} placeholder="Add specialization..." />
//             <button className="btn-primary"><Plus size={15} /> Add</button>
//           </form>
//           {specialties.slice(1).map(s => <div className="master-item" key={s}>{s}<Badge tone="green">Active</Badge></div>)}
//         </section>

//         <section className="panel master-panel">
//           <div className="panel-heading"><div><h3><Hospital size={17} /> Hospitals</h3><p>Registered healthcare facilities</p></div><Badge tone="blue">{hospitals.length}</Badge></div>
//           <form className="master-add" onSubmit={e => { e.preventDefault(); if (newHosp.trim()) { setHospitals(v => [...v, newHosp.trim()]); setNewHosp(''); notify('Hospital added.'); } }}>
//             <input value={newHosp} onChange={e => setNewHosp(e.target.value)} placeholder="Add hospital..." />
//             <button className="btn-primary"><Plus size={15} /> Add</button>
//           </form>
//           {hospitals.map(s => <div className="master-item" key={s}>{s}<Badge tone="green">Active</Badge></div>)}
//         </section>
//       </div>
//     </>
//   );
// }

// function Profile({ user, role, onSave, onLogout }) {
//   const [name, setName] = useState(user?.name || '');
//   const [email, setEmail] = useState(user?.email || '');
//   const [phone, setPhone] = useState(user?.phone || '');
//   const [city, setCity] = useState(user?.city || '');
//   const [whatsapp, setWhatsapp] = useState(user?.whatsapp || '');

//   useEffect(() => {
//     setName(user?.name || '');
//     setEmail(user?.email || '');
//     setPhone(user?.phone || '');
//     setCity(user?.city || '');
//     setWhatsapp(user?.whatsapp || '');
//   }, [user]);

//   return (
//     <>
//       <PageHeading eyebrow="ACCOUNT PREFERENCES" title={role === 'Patient' ? 'My profile' : 'Account settings'} description="Manage your personal information and account preferences." />
//       <section className="panel profile-panel">
//         <div className="profile-cover" />
//         <div className="profile-body">
//           <Avatar initials={getInitials(name)} size="xl" />
//           <div>
//             <h2>{name}</h2>
//             <p>{role} account · Member since {user?.joined || 'November 2026'}</p>
//           </div>
//           <button className="btn-danger" onClick={onLogout}><LogOut size={14} /> Sign out</button>
//         </div>
//         <div className="profile-fields">
//           <label>Full name<input value={name} onChange={e => setName(e.target.value)} /></label>
//           <label>Email address<input value={email} onChange={e => setEmail(e.target.value)} /></label>
//           <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} /></label>
//           <label>City<input value={city} onChange={e => setCity(e.target.value)} /></label>
//           <label>WhatsApp number<input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="+92 300 1234567" /></label>
//           <label>CNIC number<input value={user?.cnic ? formatCnic(user.cnic) : 'Not provided'} disabled /></label>
//         </div>
//         <div className="profile-save">
//           <button className="btn-primary" onClick={() => onSave({ name, email, phone, city, whatsapp })}>Save changes</button>
//         </div>
//       </section>
//     </>
//   );
// }

// const CONSULT_MODES = [
//   { id: 'Chat', label: 'Chat', icon: MessageCircle },
//   { id: 'Video', label: 'Video call', icon: Video },
//   { id: 'WhatsApp', label: 'WhatsApp checkup', icon: Smartphone }
// ];

// const consultTone = (status) => status === 'Active' ? 'green' : status === 'Requested' ? 'amber' : status === 'Cancelled' ? 'red' : 'gray';

// function NewConsultation({ doctors, defaultDoctor, onSubmit, onClose }) {
//   const [doctorId, setDoctorId] = useState(String(defaultDoctor?.id ?? doctors[0]?.id ?? ''));
//   const [mode, setMode] = useState('Chat');
//   const [time, setTime] = useState('As soon as possible');
//   const [symptoms, setSymptoms] = useState('');
//   const doctor = doctors.find(d => String(d.id) === doctorId);

//   const submit = (e) => {
//     e.preventDefault();
//     if (!doctor || !symptoms.trim()) return;
//     onSubmit({ doctorId, mode, time, symptoms: symptoms.trim() });
//   };

//   return (
//     <div className="modal-backdrop" onClick={onClose}>
//       <div className="modal" onClick={e => e.stopPropagation()}>
//         <div className="modal-head">
//           <div><span className="eyebrow">ONLINE CONSULTATION</span><h2>Request an online checkup</h2></div>
//           <button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button>
//         </div>
//         <form className="booking-form" onSubmit={submit}>
//           <label>Doctor
//             <select value={doctorId} onChange={e => setDoctorId(e.target.value)}>
//               {doctors.map(d => <option key={d.id} value={d.id}>{d.name} · {d.specialty}</option>)}
//             </select>
//           </label>

//           <div>
//             <span className="field-label">How would you like your checkup?</span>
//             <div className="mode-pills">
//               {CONSULT_MODES.map(({ id, label, icon: Icon }) => (
//                 <button key={id} type="button" className={`mode-pill ${mode === id ? 'active' : ''}`} onClick={() => setMode(id)}>
//                   <Icon size={14} />{label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <label>Preferred time
//             <select value={time} onChange={e => setTime(e.target.value)}>
//               <option>As soon as possible</option><option>Today evening</option><option>Tomorrow morning</option><option>Tomorrow evening</option>
//             </select>
//           </label>

//           <label>What would you like to discuss?
//             <textarea rows="3" required value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Describe your symptoms or the reason for your checkup..." />
//           </label>

//           {mode === 'WhatsApp' && (
//             <div className="modal-note whatsapp-note">
//               <Smartphone size={16} />
//               <span>WhatsApp will open with a ready message to {doctor?.name || 'the doctor'}. Do not send your CNIC or passwords over WhatsApp. For emergencies, contact local emergency services instead.</span>
//             </div>
//           )}
//           <div className="modal-note"><ShieldCheck size={16} /> Your request and symptoms are shared only with the doctor you choose.</div>
//           <button className="btn-primary full" type="submit">Send request <ArrowRight size={16} /></button>
//         </form>
//       </div>
//     </div>
//   );
// }

// function Consultation({ role, currentUser, doctors, accounts, consultations, activeId, setActiveId, send, setStatus, onNew, onStartVideo, onWhatsApp }) {
//   const [input, setInput] = useState('');
//   const endRef = useRef(null);
//   const isPatient = role === 'Patient';
//   const active = consultations.find(c => c.id === activeId) || consultations[0];

//   useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }); }, [active?.id, active?.messages.length]);

//   const heading = (
//     <PageHeading
//       eyebrow="CARE WITHOUT DISTANCE"
//       title="Online consultation"
//       description={isPatient ? 'Chat, video call, or message your doctor on WhatsApp for an online checkup.' : 'Review consultation requests and continue conversations with your patients.'}
//       action={isPatient ? <button className="btn-primary" onClick={onNew}><ClipboardPlus size={16} /> New consultation</button> : null}
//     />
//   );

//   if (!active) {
//     return (
//       <>
//         {heading}
//         <div className="empty-state">
//           <MessageCircle size={28} />
//           <h3>No consultations yet</h3>
//           <p>{isPatient ? 'Request an online checkup with a doctor by chat, video, or WhatsApp.' : 'New consultation requests from patients will appear here.'}</p>
//           {isPatient && <button className="btn-primary" onClick={onNew}><ClipboardPlus size={16} /> Request a consultation</button>}
//         </div>
//       </>
//     );
//   }

//   const doctor = doctors.find(d => String(d.id) === String(active.doctorId));
//   const patientAcc = accounts.find(a => a.id === active.patientId);
//   const person = isPatient
//     ? { name: active.doctorName, sub: `${active.specialty}${doctor ? ` · ${doctor.hospital}` : ''}`, initials: doctor?.initials || getInitials(active.doctorName), color: doctor?.color || 'mint', phone: doctor?.whatsapp }
//     : { name: active.patientName, sub: 'Patient', initials: getInitials(active.patientName), color: 'blue', phone: patientAcc?.whatsapp || patientAcc?.phone };
//   const mineFrom = isPatient ? 'patient' : 'doctor';
//   const canChat = active.status === 'Requested' || active.status === 'Active';

//   const whatsappText = isPatient
//     ? `Hello ${active.doctorName}, this is ${active.patientName} from MedConnect about my online checkup. Reason: ${active.symptoms}`
//     : `Hello ${active.patientName}, this is ${currentUser.name} from MedConnect about your online consultation.`;

//   const submit = (e) => {
//     e.preventDefault();
//     const text = input.trim();
//     if (!text || !canChat) return;
//     send(active.id, text);
//     setInput('');
//   };

//   return (
//     <>
//       {heading}
//       <div className="consult-layout three">
//         <aside className="panel consult-list">
//           <h3>{isPatient ? 'My consultations' : 'Consultations'} <span className="count-pill">{consultations.length}</span></h3>
//           {consultations.map(c => (
//             <button key={c.id} type="button" className={`consult-item ${c.id === active.id ? 'active' : ''}`} onClick={() => setActiveId(c.id)}>
//               <Avatar initials={getInitials(isPatient ? c.doctorName : c.patientName)} color={isPatient ? 'mint' : 'blue'} size="sm" />
//               <span>
//                 <b>{isPatient ? c.doctorName : c.patientName}</b>
//                 <small>{c.mode} · {c.date}</small>
//                 <Badge tone={consultTone(c.status)} dot>{c.status}</Badge>
//               </span>
//             </button>
//           ))}
//         </aside>

//         <section className="panel consult-chat">
//           <div className="consult-person">
//             <Avatar initials={person.initials} color={person.color} />
//             <div><b>{person.name} {isPatient && <Badge tone="green">Verified</Badge>}</b><span>{person.sub}</span><small><i /> {active.mode} consultation · {active.status}</small></div>
//             <div className="consult-actions">
//               <button className="btn-primary" onClick={() => onStartVideo({ name: person.name, initials: person.initials, color: person.color })}><Video size={15} /> Video call</button>
//               <button className="btn-whatsapp" onClick={() => onWhatsApp(person.phone, whatsappText)}><MessageCircle size={15} /> WhatsApp</button>
//             </div>
//           </div>
//           <div className="consult-date">{active.date.toUpperCase()}</div>
//           <div className="consult-messages">
//             {active.messages.map((m, i) => (
//               <div className={`consult-message ${m.from === mineFrom ? 'mine' : ''}`} key={i}>
//                 <div>{m.text}</div>
//                 <small>{m.time}</small>
//               </div>
//             ))}
//             <div ref={endRef} />
//           </div>
//           <form className="consult-compose" onSubmit={submit}>
//             <button type="button" className="icon-button" title="Attachments need the backend" disabled><Paperclip size={18} /></button>
//             <input value={input} onChange={e => setInput(e.target.value)} placeholder={canChat ? 'Write your message...' : `This consultation is ${active.status.toLowerCase()}`} disabled={!canChat} />
//             <button className="send-round" type="submit" disabled={!canChat || !input.trim()}><Send size={17} /></button>
//           </form>
//         </section>

//         <aside className="consult-details panel">
//           <h3>Consultation details</h3>
//           <div className="consult-detail-row"><Calendar size={16} /><span><small>Requested</small><b>{active.date}</b></span></div>
//           <div className="consult-detail-row"><Clock size={16} /><span><small>Preferred time</small><b>{active.time}</b></span></div>
//           <div className="consult-detail-row"><Video size={16} /><span><small>Type</small><b>{active.mode === 'WhatsApp' ? 'WhatsApp checkup' : `${active.mode} consultation`}</b></span></div>
//           <div className="consult-detail-row"><ClipboardList size={16} /><span><small>Reason</small><b>{active.symptoms}</b></span></div>
//           <div className="consult-safe"><LockKeyhole size={16} /><span>Chat and video stay inside MedConnect. WhatsApp messages leave the app, so keep them brief and avoid ID numbers.</span></div>

//           <div className="consult-status-actions">
//             {!isPatient && active.status === 'Requested' && (
//               <>
//                 <button className="btn-primary" onClick={() => setStatus(active.id, 'Active')}><Check size={14} /> Accept request</button>
//                 <button className="btn-danger" onClick={() => setStatus(active.id, 'Cancelled')}>Decline</button>
//               </>
//             )}
//             {!isPatient && active.status === 'Active' && <button className="btn-outline" onClick={() => setStatus(active.id, 'Completed')}>Mark as completed</button>}
//             {isPatient && active.status === 'Requested' && <button className="btn-danger" onClick={() => setStatus(active.id, 'Cancelled')}>Cancel request</button>}
//             {isPatient && active.status === 'Active' && <button className="btn-outline" onClick={() => setStatus(active.id, 'Completed')}>End consultation</button>}
//           </div>
//         </aside>
//       </div>
//     </>
//   );
// }

// function PatientData({ role, currentUser, accounts, folders, records, appointments, consultations, notify, onWhatsApp }) {
//   const isSelf = role === 'Patient';
//   const isAdmin = role === 'Administrator';
//   const [q, setQ] = useState('');
//   const [openId, setOpenId] = useState(null);

//   const patients = useMemo(
//     () => isSelf ? accounts.filter(a => a.id === currentUser.id) : accounts.filter(a => a.role === 'Patient'),
//     [accounts, isSelf, currentUser.id]
//   );

//   const dataFor = (p) => ({
//     records: records.filter(r => (r.patientId || 'u1') === p.id),
//     appointments: appointments.filter(a => (a.patientId || 'u1') === p.id),
//     consultations: consultations.filter(c => c.patientId === p.id)
//   });

//   const shown = patients.filter(p => {
//     const term = q.trim().toLowerCase();
//     if (!term) return true;
//     const digits = cnicDigits(term);
//     return `${p.name} ${p.email} ${p.city} ${p.phone}`.toLowerCase().includes(term) || (isAdmin && digits.length >= 4 && cnicDigits(p.cnic).includes(digits));
//   });

//   const totals = patients.reduce((t, p) => {
//     const d = dataFor(p);
//     return { records: t.records + d.records.length, consultations: t.consultations + d.consultations.length, pending: t.pending + d.consultations.filter(c => c.status === 'Requested').length };
//   }, { records: 0, consultations: 0, pending: 0 });

//   const opened = patients.find(p => p.id === openId);

//   if (isSelf) {
//     const me = patients[0] || currentUser;
//     return (
//       <>
//         <PageHeading eyebrow="ALL YOUR INFORMATION IN ONE PLACE" title="My health data" description="Your profile, medical records, appointments, and consultations together." />
//         <PatientFile patient={me} data={dataFor(me)} role={role} isSelf notify={notify} onWhatsApp={onWhatsApp} />
//       </>
//     );
//   }

//   return (
//     <>
//       <PageHeading
//         eyebrow={isAdmin ? 'ADMINISTRATION' : 'CLINICAL WORKSPACE'}
//         title="Patient data"
//         description="All registered patients and their records, appointments, and consultations in one place."
//       />
//       {role === 'Doctor' && (
//         <CnicLookup accounts={accounts} folders={folders} records={records} notify={notify} />
//       )}
//       <div className="stats-grid compact-stats">
//         <Stat label="Registered patients" value={patients.length} icon={Users} />
//         <Stat label="Medical records" value={totals.records} icon={FileText} tone="blue" />
//         <Stat label="Consultations" value={totals.consultations} icon={MessageCircle} tone="purple" />
//         <Stat label="Pending requests" value={totals.pending} icon={Clock} tone="peach" />
//       </div>
//       <div className="record-notice">
//         <ShieldCheck size={18} />
//         <div>
//           <b>{isAdmin ? 'Sensitive personal data' : 'Open only the files of patients you are treating'}</b>
//           <span>CNIC numbers are masked in lists{isAdmin ? ' and can be revealed inside a patient file' : ' and are not shown to doctors'}. In production, the backend must check patient consent and log every access.</span>
//         </div>
//       </div>
//       <section className="panel table-panel">
//         <div className="panel-heading">
//           <div><h3>Patients <span className="count-pill">{shown.length}</span></h3><p>Select a patient to open their complete file</p></div>
//           <div className="directory-search compact"><Search size={15} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={isAdmin ? 'Search name, email, city, CNIC...' : 'Search name, email, city...'} /></div>
//         </div>
//         <div className="table-scroll">
//           <table>
//             <thead><tr><th>PATIENT</th><th>CNIC</th><th>PHONE</th><th>CITY</th><th>RECORDS</th><th>VISITS</th><th>CONSULTS</th><th>FILE</th></tr></thead>
//             <tbody>
//               {shown.map(p => {
//                 const d = dataFor(p);
//                 return (
//                   <tr key={p.id}>
//                     <td><div className="table-person"><Avatar initials={getInitials(p.name)} size="sm" /><span><b>{p.name}</b><small>{p.email}</small></span></div></td>
//                     <td>{maskCnic(p.cnic)}</td>
//                     <td>{p.phone || '—'}</td>
//                     <td>{p.city || '—'}</td>
//                     <td>{d.records.length}</td>
//                     <td>{d.appointments.length}</td>
//                     <td>{d.consultations.length}</td>
//                     <td><button className="table-action" onClick={() => setOpenId(p.id)}>Open file <ChevronRight size={14} /></button></td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//         {shown.length === 0 && <div className="empty-state"><Search size={26} /><h3>No patients found</h3><p>Try a different search term.</p></div>}
//       </section>

//       {opened && (
//         <div className="modal-backdrop" onClick={() => setOpenId(null)}>
//           <div className="modal wide" onClick={e => e.stopPropagation()}>
//             <div className="modal-head">
//               <div><span className="eyebrow">PATIENT FILE</span><h2>{opened.name}</h2></div>
//               <button className="icon-button" onClick={() => setOpenId(null)} aria-label="Close"><X size={19} /></button>
//             </div>
//             <PatientFile patient={opened} data={dataFor(opened)} role={role} isSelf={false} notify={notify} onWhatsApp={onWhatsApp} embedded />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// function PatientFile({ patient, data, role, isSelf, notify, onWhatsApp, embedded = false }) {
//   const [showCnic, setShowCnic] = useState(false);
//   const canReveal = isSelf || role === 'Administrator';
//   const cnicText = canReveal && showCnic ? (patient.cnic ? formatCnic(patient.cnic) : 'Not provided') : maskCnic(patient.cnic);

//   const exportData = () => {
//     // Passwords are never exported. CNIC is included only if this viewer may see it.
//     const { password, ...profile } = patient;
//     const payload = { profile: { ...profile, cnic: canReveal ? profile.cnic : maskCnic(profile.cnic) }, ...data };
//     const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `patient-${patient.name.toLowerCase().replace(/\s+/g, '-')}.json`;
//     a.click();
//     URL.revokeObjectURL(url);
//     notify('Patient data exported as JSON.');
//   };

//   const fields = [
//     ['Full name', patient.name, User],
//     ['Email', patient.email, Mail],
//     ['Phone', patient.phone || 'Not provided', Phone],
//     ['WhatsApp', patient.whatsapp || patient.phone || 'Not provided', Smartphone],
//     ['City', patient.city || 'Not provided', MapPin],
//     ['Member since', patient.joined || '—', Calendar]
//   ];

//   return (
//     <div className={`patient-file ${embedded ? 'embedded' : ''}`}>
//       <section className={embedded ? 'pf-block' : 'panel pf-block'}>
//         <div className="pf-top">
//           <Avatar initials={getInitials(patient.name)} size="lg" />
//           <div className="pf-who"><b>{patient.name}</b><span>Patient · <Badge tone={patient.status === 'Suspended' ? 'red' : 'green'} dot>{patient.status || 'Active'}</Badge></span></div>
//           <div className="pf-actions">
//             {!isSelf && <button className="btn-whatsapp" onClick={() => onWhatsApp(patient.whatsapp || patient.phone, `Hello ${patient.name}, this is MedConnect regarding your health file.`)}><MessageCircle size={14} /> WhatsApp</button>}
//             <button className="btn-outline" onClick={exportData}><ArrowDownToLine size={14} /> Download data</button>
//           </div>
//         </div>
//         <div className="pf-grid">
//           <div className="pf-field">
//             <IdCard size={15} />
//             <span><small>CNIC</small><b>{cnicText}</b></span>
//             {canReveal && patient.cnic && (
//               <button type="button" className="icon-button" onClick={() => setShowCnic(v => !v)} aria-label={showCnic ? 'Hide CNIC' : 'Show CNIC'}>
//                 {showCnic ? <EyeOff size={15} /> : <Eye size={15} />}
//               </button>
//             )}
//           </div>
//           {fields.map(([label, value, Icon]) => (
//             <div className="pf-field" key={label}><Icon size={15} /><span><small>{label}</small><b>{value}</b></span></div>
//           ))}
//         </div>
//       </section>

//       <section className={embedded ? 'pf-block' : 'panel pf-block'}>
//         <h3><FileText size={15} /> Medical records <span className="count-pill">{data.records.length}</span></h3>
//         {data.records.length === 0 && <p className="pf-empty">No medical records uploaded yet.</p>}
//         {data.records.map(r => (
//           <div className="pf-row" key={r.id}>
//             <div className={`file-icon ${r.color}`}><FileText size={16} /></div>
//             <span><b>{r.title}</b><small>{r.category} · {r.date}</small></span>
//             <em>{r.type} · {r.size}</em>
//           </div>
//         ))}
//       </section>

//       <section className={embedded ? 'pf-block' : 'panel pf-block'}>
//         <h3><CalendarDays size={15} /> Appointments <span className="count-pill">{data.appointments.length}</span></h3>
//         {data.appointments.length === 0 && <p className="pf-empty">No appointments yet.</p>}
//         {data.appointments.map(a => (
//           <div className="pf-row" key={a.id}>
//             <Avatar initials={a.initials} color={a.color} size="sm" />
//             <span><b>{a.doctor}</b><small>{a.type} · {a.date}, {a.time}</small></span>
//             <Badge tone={a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber'} dot>{a.status}</Badge>
//           </div>
//         ))}
//       </section>

//       <section className={embedded ? 'pf-block' : 'panel pf-block'}>
//         <h3><MessageCircle size={15} /> Online consultations <span className="count-pill">{data.consultations.length}</span></h3>
//         {data.consultations.length === 0 && <p className="pf-empty">No online consultations yet.</p>}
//         {data.consultations.map(c => (
//           <div className="pf-row" key={c.id}>
//             <Avatar initials={getInitials(c.doctorName)} color="mint" size="sm" />
//             <span><b>{c.doctorName}</b><small>{c.mode} · {c.date} · {c.symptoms}</small></span>
//             <Badge tone={consultTone(c.status)} dot>{c.status}</Badge>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// }

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, AlertCircle, ArrowDownToLine, ArrowRight, Bell, Calendar, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardList, Clock, CloudUpload,
  FileText, Filter, Heart, HeartPulse, Hospital, LayoutDashboard, LogOut, MapPin, Menu,
  MessageCircle, Navigation, Plus, Search, Send, Settings, Shield, ShieldCheck,
  Stethoscope, User, UserCheck, UserPlus, Users, Video, X, Bot, LockKeyhole, Eye, EyeOff,
  Trash2, Phone, Paperclip, Mic, Sparkles, MapPinned, CircleHelp, TrendingUp,
  IdCard, Database, ClipboardPlus, Mail, Smartphone
} from 'lucide-react';
import { askHealthAssistant, searchPlaces } from './api';
import { buildWhatsAppLink, cnicDigits, formatCnic, isValidCnic, maskCnic, normalizePhone } from './utils';
import MedicalFolders from './components/patient/MedicalFolders';
import CnicLookup from './components/doctor/CnicLookup';

const THEME_OPTIONS = [
  { id: 'mint', label: 'Mint', top: '#e6f5f1', bottom: '#0e766e', meta: '#0e766e' },
  { id: 'blue', label: 'Ocean Blue', top: '#edf3fc', bottom: '#355c9a', meta: '#355c9a' },
  { id: 'rose', label: 'Warm Rose', top: '#f7f1ec', bottom: '#944449', meta: '#944449' },
  { id: 'sage', label: 'Sage Green', top: '#eef3ea', bottom: '#5a774b', meta: '#5a774b' },
  { id: 'lavender', label: 'Midnight Lavender', top: '#131736', bottom: '#8392ff', meta: '#141a38' },
  { id: 'amber', label: 'Obsidian Gold', top: '#16181c', bottom: '#dfb14b', meta: '#181b20' }
];

// Placeholder only. Replace with each doctor's real WhatsApp number (doctors enter theirs when they register).
const DEMO_WHATSAPP = '+92 300 0000000';

const doctorsSeed = [
  { id: 1, name: 'Dr. Ayesha Khan', specialty: 'Cardiologist', city: 'Islamabad', hospital: 'Shifa International Hospital', rating: '4.9', experience: '12 years', fee: 'Rs. 2,000', available: true, initials: 'AK', color: 'mint', next: 'Today, 4:30 PM', lat: 33.7077, lon: 73.0501, whatsapp: DEMO_WHATSAPP },
  { id: 2, name: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', city: 'Rawalpindi', hospital: 'Maryam Memorial Hospital', rating: '4.8', experience: '9 years', fee: 'Rs. 1,800', available: true, initials: 'HS', color: 'blue', next: 'Today, 6:00 PM', lat: 33.6007, lon: 73.0679, whatsapp: DEMO_WHATSAPP },
  { id: 3, name: 'Dr. Sara Ahmed', specialty: 'Dermatologist', city: 'Islamabad', hospital: 'Kulsum International Hospital', rating: '4.9', experience: '8 years', fee: 'Rs. 1,500', available: false, initials: 'SA', color: 'peach', next: 'Tomorrow, 10:00 AM', lat: 33.7150, lon: 73.0780, whatsapp: DEMO_WHATSAPP },
  { id: 4, name: 'Dr. Bilal Mahmood', specialty: 'Pediatrician', city: 'Attock', hospital: 'DHQ Hospital Attock', rating: '4.7', experience: '15 years', fee: 'Rs. 1,200', available: true, initials: 'BM', color: 'lavender', next: 'Today, 5:15 PM', lat: 33.7660, lon: 72.3609, whatsapp: DEMO_WHATSAPP },
  { id: 5, name: 'Dr. Zainab Ali', specialty: 'General Physician', city: 'Peshawar', hospital: 'Rehman Medical Institute', rating: '4.8', experience: '10 years', fee: 'Rs. 1,000', available: true, initials: 'ZA', color: 'mint', next: 'Tomorrow, 11:30 AM', lat: 34.0043, lon: 71.5249, whatsapp: DEMO_WHATSAPP },
  { id: 6, name: 'Dr. Usman Tariq', specialty: 'Orthopedic', city: 'Lahore', hospital: 'Doctors Hospital', rating: '4.6', experience: '11 years', fee: 'Rs. 2,000', available: true, initials: 'UT', color: 'blue', next: 'Friday, 2:00 PM', lat: 31.4697, lon: 74.2728, whatsapp: DEMO_WHATSAPP }
];

const initialAppointments = [
  { id: 1, patientId: 'u1', doctor: 'Dr. Ayesha Khan', specialty: 'Cardiologist', date: 'Today, Nov 27', time: '4:30 PM', type: 'Video consultation', status: 'Confirmed', initials: 'AK', color: 'mint' },
  { id: 2, patientId: 'u1', doctor: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', date: 'Nov 29, 2026', time: '11:00 AM', type: 'In-person visit', status: 'Pending', initials: 'HS', color: 'blue' },
  { id: 3, patientId: 'u1', doctor: 'Dr. Sara Ahmed', specialty: 'Dermatologist', date: 'Dec 02, 2026', time: '10:00 AM', type: 'Video consultation', status: 'Confirmed', initials: 'SA', color: 'peach' }
];

const foldersSeed = [
  { id: 'fld_cardio', patientId: 'u1', name: 'Dr. Ayesha — Cardiology', doctorName: 'Dr. Ayesha Khan', notes: 'Heart checkups and blood work', createdAt: 'Nov 12, 2026' },
  { id: 'fld_neuro', patientId: 'u1', name: 'Dr. Hamza — Neurology', doctorName: 'Dr. Hamza Siddiqui', notes: 'Prescriptions and chest imaging', createdAt: 'Oct 28, 2026' }
];

const recordsSeed = [
  { id: 1, patientId: 'u1', folderId: 'fld_cardio', title: 'Complete Blood Count (CBC)', category: 'Lab result', date: 'Nov 18, 2026', doctor: 'Dr. Ayesha Khan', type: 'PDF', size: '248 KB', color: 'red' },
  { id: 2, patientId: 'u1', folderId: 'fld_cardio', title: 'Cardiology Consultation', category: 'Doctor report', date: 'Nov 12, 2026', doctor: 'Dr. Ayesha Khan', type: 'PDF', size: '1.2 MB', color: 'blue' },
  { id: 3, patientId: 'u1', folderId: 'fld_neuro', title: 'Prescription — Vitamin D', category: 'Prescription', date: 'Oct 28, 2026', doctor: 'Dr. Hamza Siddiqui', type: 'PDF', size: '186 KB', color: 'green' },
  { id: 4, patientId: 'u1', folderId: 'fld_neuro', title: 'Chest X-Ray', category: 'Imaging', date: 'Oct 14, 2026', doctor: 'City Diagnostic Centre', type: 'JPG', size: '3.4 MB', color: 'purple' }
];

const specialtiesSeed = ['All specialties', 'Cardiologist', 'Neurologist', 'Dermatologist', 'Pediatrician', 'General Physician', 'Orthopedic', 'Dentist', 'Gynecologist'];

const seedAccounts = [
  { id: 'u1', name: 'Muazzam Ali', email: 'muazzam@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000001-1', phone: '+92 300 0000000', whatsapp: '+92 300 0000000', city: 'Islamabad', joined: 'Nov 01, 2026', status: 'Active' },
  { id: 'u2', name: 'Dr. Ayesha Khan', email: 'ayesha@medconnect.pk', password: 'password123', role: 'Doctor', cnic: '61101-0000002-2', phone: '+92 301 5551234', whatsapp: DEMO_WHATSAPP, city: 'Islamabad', specialty: 'Cardiologist', hospital: 'Shifa International Hospital', joined: 'Oct 18, 2026', status: 'Active' },
  { id: 'u3', name: 'Admin User', email: 'admin@medconnect.pk', password: 'password123', role: 'Administrator', cnic: '61101-0000003-3', phone: '+92 300 9998877', city: 'Islamabad', joined: 'Oct 10, 2026', status: 'Active' },
  { id: 'u4', name: 'Amina Raza', email: 'amina@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000004-4', phone: '+92 300 0000000', whatsapp: '+92 300 0000000', city: 'Attock', joined: 'Nov 10, 2026', status: 'Active' },
  { id: 'u5', name: 'Usman Khan', email: 'usman@example.com', password: 'password123', role: 'Patient', cnic: '37301-0000005-5', phone: '+92 300 0000000', city: 'Rawalpindi', joined: 'Nov 14, 2026', status: 'Active' }
];

// Older saved browser data may lack the new fields (CNIC, WhatsApp) or the new demo accounts.
function fillSeedFields(acc) {
  const seed = seedAccounts.find(x => x.id === acc.id);
  if (!seed) return acc;
  return { ...acc, cnic: acc.cnic || seed.cnic, whatsapp: acc.whatsapp ?? seed.whatsapp };
}
function migrateAccounts(list) {
  const base = Array.isArray(list) ? list.map(fillSeedFields) : seedAccounts;
  const missing = seedAccounts.filter(x => !base.some(a => a.id === x.id));
  return [...base, ...missing];
}

const todayLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const consultationsSeed = [
  {
    id: 'c1', patientId: 'u1', patientName: 'Muazzam Ali', doctorId: 1, doctorName: 'Dr. Ayesha Khan', specialty: 'Cardiologist',
    mode: 'Video', symptoms: 'Discuss my recent test results', status: 'Active', date: 'Nov 27, 2026', time: '4:30 PM',
    messages: [
      { from: 'doctor', text: 'Hello! I have reviewed your appointment request. How have you been feeling?', time: '4:02 PM' },
      { from: 'patient', text: 'Hello doctor, I wanted to discuss my recent test results.', time: '4:04 PM' }
    ]
  },
  {
    id: 'c2', patientId: 'u4', patientName: 'Amina Raza', doctorId: 4, doctorName: 'Dr. Bilal Mahmood', specialty: 'Pediatrician',
    mode: 'WhatsApp', symptoms: 'My child has had a mild fever for two days', status: 'Requested', date: 'Nov 26, 2026', time: 'As soon as possible',
    messages: [{ from: 'patient', text: 'Consultation request: My child has had a mild fever for two days', time: '9:15 AM' }]
  }
];

function getInitials(name = '') {
  const parts = name.replace(/^dr\.?\s+/i, '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'MC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function Avatar({ initials, color = 'mint', size = 'md' }) {
  return <div className={`avatar ${color} ${size}`}>{initials}</div>;
}

function Badge({ children, tone = 'gray', dot = false }) {
  return <span className={`badge ${tone}`}>{dot && <i />}{children}</span>;
}

function Stat({ label, value, change, icon: Icon, tone = 'mint' }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {change && <div className="stat-change"><TrendingUp size={13} />{change}</div>}
    </div>
  );
}

function ThemePalette({ theme, setTheme }) {
  return (
    <div className="theme-palette" aria-label="Choose color theme">
      {THEME_OPTIONS.map(t => (
        <button
          key={t.id}
          type="button"
          title={`${t.label} theme`}
          aria-label={`${t.label} theme`}
          className={`theme-dot ${theme === t.id ? 'selected' : ''}`}
          style={{ '--dot-top': t.top, '--dot-bottom': t.bottom }}
          onClick={() => setTheme(t.id)}
        />
      ))}
    </div>
  );
}

function getDemoAIReply(text) {
  const q = text.toLowerCase();
  if (q.includes('cbc') || q.includes('blood test')) {
    return 'A Complete Blood Count (CBC) measures red blood cells (oxygen transport), white blood cells (immune response), hemoglobin, hematocrit, and platelets (clotting). Ask your doctor which specific values are outside the reference range for your age and symptoms.';
  }
  if (q.includes('cardio') || q.includes('heart')) {
    return 'Before a cardiology visit, bring recent ECG/lab reports, a list of current medications or supplements, and note when any chest discomfort, shortness of breath, or palpitations occur (at rest or during exertion).';
  }
  if (q.includes('pressure') || q.includes('bp')) {
    return 'Blood pressure has two numbers: systolic (top, pressure when your heart beats) and diastolic (bottom, pressure when your heart rests). For most adults, below 120/80 mmHg is considered normal. Track readings at the same time daily to share with your doctor.';
  }
  if (q.includes('question') || q.includes('ask')) {
    return 'Helpful questions for your doctor:\n1. What are the possible causes of my symptoms?\n2. Which tests do I actually need right now?\n3. What are my treatment options and their side effects?\n4. When should I follow up or seek urgent care?';
  }
  return 'Thanks for your question! In this frontend demo mode, I can share general health guidance, help you prepare questions for your appointment, or guide you to book a specialist in Find a Doctor. For personal diagnosis or urgent symptoms, always consult a qualified doctor.';
}

export default function App() {
  const [theme, setTheme] = useState(() => readStorage('medconnect_theme', 'mint'));
  const [accounts, setAccounts] = useState(() => migrateAccounts(readStorage('medconnect_accounts', seedAccounts)));
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = readStorage('medconnect_session', seedAccounts[0]);
    return saved ? fillSeedFields(saved) : saved;
  });
  const [role, setRole] = useState(() => readStorage('medconnect_session', seedAccounts[0])?.role || 'Patient');
  const [page, setPage] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const [search, setSearch] = useState('');
  const [doctorQuery, setDoctorQuery] = useState('');
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('All specialties');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [doctors, setDoctors] = useState(() => readStorage('medconnect_doctors', doctorsSeed).map(d => ({ ...d, whatsapp: d.whatsapp ?? DEMO_WHATSAPP })));
  const [appointments, setAppointments] = useState(() => readStorage('medconnect_appointments', initialAppointments));
  const [records, setRecords] = useState(() => readStorage('medconnect_records', recordsSeed));
  const [folders, setFolders] = useState(() => readStorage('medconnect_folders', foldersSeed));
  const [specialties, setSpecialties] = useState(specialtiesSeed);

  const [modal, setModal] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [toast, setToast] = useState('');
  const [logoutModal, setLogoutModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  const [locationQuery, setLocationQuery] = useState('');
  const [placeResults, setPlaceResults] = useState([]);
  const [placeLoading, setPlaceLoading] = useState(false);
  const [placeError, setPlaceError] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);

  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', content: 'Hello! I’m your MedConnect AI health assistant. I can help explain general health topics, prepare questions for your doctor, and guide you around MedConnect. I’m not a substitute for professional medical advice. How can I help today?' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const [consultations, setConsultations] = useState(() => readStorage('medconnect_consultations', consultationsSeed));
  const [activeConsultId, setActiveConsultId] = useState('');
  const [consultTarget, setConsultTarget] = useState(null);
  const [videoCall, setVideoCall] = useState(null);

  const [consent, setConsent] = useState([
    { doctor: 'Dr. Ayesha Khan', specialty: 'Cardiologist', access: 'Full medical history', expires: 'Dec 15, 2026', active: true },
    { doctor: 'Dr. Hamza Siddiqui', specialty: 'Neurologist', access: 'Reports & prescriptions', expires: 'Nov 30, 2026', active: true }
  ]);

  const [doctorsPending, setDoctorsPending] = useState([
    { id: 1, name: 'Dr. Farhan Malik', specialty: 'Cardiologist', city: 'Islamabad', hospital: 'PIMS Hospital', experience: '9 years', fee: 'Rs. 1,800', submitted: 'Nov 25, 2026', initials: 'FM' },
    { id: 2, name: 'Dr. Hira Shah', specialty: 'Gynecologist', city: 'Peshawar', hospital: 'Khyber Teaching Hospital', experience: '7 years', fee: 'Rs. 1,500', submitted: 'Nov 24, 2026', initials: 'HS' }
  ]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeStorage('medconnect_theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    const active = THEME_OPTIONS.find(t => t.id === theme);
    if (meta && active) meta.setAttribute('content', active.meta);
  }, [theme]);

  useEffect(() => { writeStorage('medconnect_accounts', accounts); }, [accounts]);
  useEffect(() => { writeStorage('medconnect_session', currentUser); }, [currentUser]);
  useEffect(() => { writeStorage('medconnect_doctors', doctors); }, [doctors]);
  useEffect(() => { writeStorage('medconnect_appointments', appointments); }, [appointments]);
  useEffect(() => { writeStorage('medconnect_records', records); }, [records]);
  useEffect(() => { writeStorage('medconnect_folders', folders); }, [folders]);
  useEffect(() => { writeStorage('medconnect_consultations', consultations); }, [consultations]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const navPatient = [
    ['Overview', LayoutDashboard],
    ['Find a Doctor', Stethoscope],
    ['Appointments', CalendarDays],
    ['Medical Records', FileText],
    ['My Health Data', Database],
    ['Online Consultation', MessageCircle],
    ['AI Health Assistant', Sparkles],
    ['Access & Privacy', ShieldCheck]
  ];
  const navDoctor = [
    ['Overview', LayoutDashboard],
    ['My Appointments', CalendarDays],
    ['Patient Data', Database],
    ['Patient Records', FileText],
    ['Consultations', MessageCircle],
    ['My Schedule', Clock]
  ];
  const navAdmin = [
    ['Overview', LayoutDashboard],
    ['Doctor Verification', UserCheck],
    ['User Management', Users],
    ['Patient Data', Database],
    ['Master Data', Hospital],
    ['Appointments', CalendarDays],
    ['Analytics', Activity]
  ];

  const nav = role === 'Patient' ? navPatient : role === 'Doctor' ? navDoctor : navAdmin;
  const go = (p) => { setPage(p); setSidebarOpen(false); setProfileMenuOpen(false); setSearch(''); };

  const filteredDoctors = useMemo(() => doctors.filter(d =>
    (!doctorQuery || `${d.name} ${d.hospital} ${d.specialty}`.toLowerCase().includes(doctorQuery.toLowerCase())) &&
    (!city || d.city.toLowerCase().includes(city.toLowerCase())) &&
    (specialty === 'All specialties' || d.specialty === specialty) &&
    (!availabilityOnly || d.available)
  ), [doctors, doctorQuery, city, specialty, availabilityOnly]);

  const quickSearchItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    const pageHits = nav
      .filter(([label]) => label.toLowerCase().includes(q))
      .map(([label]) => ({ kind: 'Page', label, action: () => go(label) }));
    const docHits = doctors
      .filter(d => `${d.name} ${d.specialty} ${d.city}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map(d => ({
        kind: d.specialty,
        label: d.name,
        action: () => {
          setDoctorQuery(d.name);
          go('Find a Doctor');
        }
      }));
    return [...pageHits, ...docHits].slice(0, 6);
  }, [search, nav, doctors]);

  const handleSignIn = (email, password) => {
    const match = accounts.find(a => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password);
    if (!match) return 'Invalid email or password. Try a demo account below or create a new account.';
    if (match.status === 'Suspended') return 'This account is currently suspended. Contact an administrator.';
    setCurrentUser(match);
    setRole(match.role);
    setPage('Overview');
    notify(`Welcome back, ${match.name}!`);
    return '';
  };

  const handleCreateAccount = (form) => {
    const exists = accounts.some(a => a.email.toLowerCase() === form.email.trim().toLowerCase());
    if (exists) return 'An account with this email already exists. Please sign in instead.';
    const cnic = cnicDigits(form.cnic);
    if (!isValidCnic(cnic)) return 'Please enter a valid 13-digit CNIC number.';
    if (accounts.some(a => a.cnic && cnicDigits(a.cnic) === cnic)) return 'An account with this CNIC already exists. Please sign in instead.';
    const newUser = {
      id: `u_${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      cnic: formatCnic(cnic),
      password: form.password,
      role: form.role,
      phone: form.phone.trim() || '+92 300 0000000',
      whatsapp: form.whatsapp?.trim() || form.phone.trim() || '',
      city: form.city.trim() || 'Islamabad',
      specialty: form.specialty || 'General Physician',
      hospital: form.hospital?.trim() || 'MedConnect Clinic',
      experience: form.experience?.trim() || '5 years',
      fee: form.fee?.trim() || 'Rs. 1,500',
      joined: todayLabel(),
      status: 'Active'
    };
    setAccounts(prev => [newUser, ...prev]);
    if (newUser.role === 'Doctor') {
      setDoctorsPending(prev => [{
        id: Date.now(),
        name: newUser.name.startsWith('Dr.') ? newUser.name : `Dr. ${newUser.name}`,
        specialty: newUser.specialty,
        city: newUser.city,
        hospital: newUser.hospital,
        experience: newUser.experience,
        fee: newUser.fee,
        whatsapp: newUser.whatsapp,
        submitted: todayLabel(),
        initials: getInitials(newUser.name)
      }, ...prev]);
    }
    setCurrentUser(newUser);
    setRole(newUser.role);
    setPage('Overview');
    notify(`Account created! Signed in as ${newUser.name}.`);
    return '';
  };

  const handleQuickDemo = (demoRole) => {
    // Always open the built-in demo account for that role, even if newer accounts exist.
    const seed = seedAccounts.find(a => a.role === demoRole);
    const found = accounts.find(a => a.id === seed.id) || seed;
    setCurrentUser(found);
    setRole(found.role);
    setPage('Overview');
    notify(`Signed in to ${found.role} workspace.`);
  };

  const performLogout = () => {
    setLogoutModal(false);
    setProfileMenuOpen(false);
    setSidebarOpen(false);
    setCurrentUser(null);
    setAuthMode('signin');
    notify('You have been signed out.');
  };

  const updateCurrentProfile = (updates) => {
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setAccounts(prev => prev.map(a => a.id === updated.id ? updated : a));
    notify('Profile updated successfully.');
  };

  const handlePlaceSearch = async (e) => {
    e?.preventDefault();
    if (!locationQuery.trim()) return;
    setPlaceLoading(true);
    setPlaceError('');
    try {
      const results = await searchPlaces(locationQuery);
      setPlaceResults(results);
      if (!results.length) setPlaceError('No places found. Try a nearby city, hospital, or landmark.');
    } catch (err) {
      setPlaceError(err.message + ' Check your internet connection.');
    } finally {
      setPlaceLoading(false);
    }
  };

  const choosePlace = (p) => {
    setSelectedPlace(p);
    setPlaceResults([]);
    setLocationQuery(p.display_name);
    setCity(p.address?.city || p.address?.town || p.address?.state || '');
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      notify('Location is not supported by this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(async pos => {
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`);
        const p = await r.json();
        setLocationQuery(p.display_name || 'Your current location');
        setSelectedPlace(p);
        setCity(p.address?.city || p.address?.town || '');
      } catch {
        setLocationQuery('Your current location');
      }
      notify('Showing places near your current location.');
    }, () => notify('Location permission was not granted. You can search for a city instead.'));
  };

  const bookDoctor = (d) => { setSelectedDoctor(d); setModal('booking'); };

  const confirmBooking = (e) => {
    e.preventDefault();
    if (!selectedDoctor) return;
    const form = new FormData(e.currentTarget);
    setAppointments(prev => [{
      id: Date.now(),
      patientId: currentUser.id,
      doctor: selectedDoctor.name,
      specialty: selectedDoctor.specialty,
      date: form.get('date') || 'Nov 30, 2026',
      time: form.get('time') || '10:00 AM',
      type: form.get('type') || 'Video consultation',
      status: 'Pending',
      initials: selectedDoctor.initials,
      color: selectedDoctor.color
    }, ...prev]);
    setModal('');
    notify('Appointment request submitted successfully.');
    go('Appointments');
  };

  const uploadRecord = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setRecords(prev => [
      ...files.map((f, i) => ({
        id: Date.now() + i,
        patientId: currentUser.id,
        title: f.name,
        category: f.type.includes('image') ? 'Imaging' : 'Lab result',
        date: 'Nov 27, 2026',
        doctor: `Uploaded by ${currentUser?.name || 'You'}`,
        type: (f.name.split('.').pop() || 'FILE').toUpperCase(),
        size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
        color: 'blue'
      })),
      ...prev
    ]);
    notify(`${files.length} file(s) added to your medical records.`);
    e.target.value = '';
  };

  const sendAI = async (e) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;
    const promptText = aiInput.trim();
    const next = [...aiMessages, { role: 'user', content: promptText }];
    setAiMessages(next);
    setAiInput('');
    setAiLoading(true);
    try {
      const reply = await askHealthAssistant(next.map(m => ({ role: m.role, content: m.content })));
      setAiMessages(v => [...v, { role: 'assistant', content: reply }]);
    } catch {
      await new Promise(r => setTimeout(r, 450));
      setAiMessages(v => [...v, { role: 'assistant', content: getDemoAIReply(promptText) }]);
    } finally {
      setAiLoading(false);
    }
  };

  const openWhatsApp = (phone, message) => {
    const link = buildWhatsAppLink(phone, message);
    if (!link) {
      notify('No valid WhatsApp number is saved for this contact yet.');
      return false;
    }
    window.open(link, '_blank', 'noopener,noreferrer');
    return true;
  };

  // Never put CNIC or other identity numbers in the pre-filled message.
  const whatsappDoctor = (d, reason = '') => openWhatsApp(
    d.whatsapp,
    `Hello ${d.name}, this is ${currentUser?.name || 'a patient'} from MedConnect. I would like an online checkup.${reason ? ` Reason: ${reason}` : ''}`
  );

  const startConsult = (d) => { setConsultTarget(d || null); setModal('consult'); };

  const createConsultation = ({ doctorId, mode, symptoms, time }) => {
    const d = doctors.find(x => String(x.id) === String(doctorId));
    if (!d) return;
    const id = `c_${Date.now()}`;
    setConsultations(prev => [{
      id, patientId: currentUser.id, patientName: currentUser.name,
      doctorId: d.id, doctorName: d.name, specialty: d.specialty,
      mode, symptoms, status: 'Requested', date: todayLabel(), time,
      messages: [{ from: 'patient', text: `Consultation request: ${symptoms}`, time: nowTime() }]
    }, ...prev]);
    setActiveConsultId(id);
    setModal('');
    setConsultTarget(null);
    go('Online Consultation');
    if (mode === 'WhatsApp') {
      if (whatsappDoctor(d, symptoms)) notify('Consultation requested. WhatsApp opened with your message.');
    } else {
      notify('Consultation request sent to the doctor.');
    }
  };

  const sendConsult = (id, text) => {
    const from = role === 'Doctor' ? 'doctor' : 'patient';
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, messages: [...c.messages, { from, text, time: nowTime() }] } : c));
    if (from === 'patient') {
      // Demo-only auto reply so the chat feels alive without a backend.
      setTimeout(() => {
        setConsultations(prev => prev.map(c => c.id === id && c.status === 'Active'
          ? { ...c, messages: [...c.messages, { from: 'doctor', text: 'Thank you for sharing that. Let’s review your symptoms and test values during our consultation.', time: nowTime() }] }
          : c));
      }, 900);
    }
  };

  const updateConsultStatus = (id, status) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    notify(`Consultation marked as ${status}.`);
  };

  const approveDoctor = (id) => {
    const doc = doctorsPending.find(d => d.id === id);
    if (doc) {
      setDoctors(prev => [{
        id: Date.now(),
        name: doc.name,
        specialty: doc.specialty,
        city: doc.city,
        hospital: doc.hospital || 'MedConnect Partner Clinic',
        rating: '4.9',
        experience: doc.experience || '8 years',
        fee: doc.fee || 'Rs. 1,500',
        whatsapp: doc.whatsapp ?? DEMO_WHATSAPP,
        available: true,
        initials: doc.initials,
        color: 'mint',
        next: 'Tomorrow, 10:00 AM'
      }, ...prev]);
    }
    setDoctorsPending(v => v.filter(d => d.id !== id));
    notify('Doctor approved and added to directory.');
  };

  if (!currentUser) {
    return (
      <>
        <AuthScreen
          mode={authMode}
          setMode={setAuthMode}
          theme={theme}
          setTheme={setTheme}
          specialties={specialties}
          onSignIn={handleSignIn}
          onCreateAccount={handleCreateAccount}
          onQuickDemo={handleQuickDemo}
        />
        {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}
      </>
    );
  }

  const isPatientRole = role === 'Patient';
  // Patients only ever see their own data; doctors/admins see everything in this demo.
  const myRecords = isPatientRole ? records.filter(r => (r.patientId || 'u1') === currentUser.id) : records;
  const myAppointments = isPatientRole ? appointments.filter(a => (a.patientId || 'u1') === currentUser.id) : appointments;
  const visibleConsultations = isPatientRole ? consultations.filter(c => c.patientId === currentUser.id) : consultations;

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={22} /></div>
          <div><b>Med<span>Connect</span></b><small>HEALTHCARE, CONNECTED</small></div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="role-switch">
          <span>Viewing as</span>
          <select value={role} onChange={e => { setRole(e.target.value); setPage('Overview'); }}>
            <option>Patient</option>
            <option>Doctor</option>
            <option>Administrator</option>
          </select>
          <ChevronDown size={14} />
        </div>

        <div className="nav-label">MENU</div>
        <nav>
          {nav.map(([label, Icon]) => (
            <button key={label} className={`nav-link ${page === label ? 'active' : ''}`} onClick={() => go(label)}>
              <Icon size={18} />
              <span>{label}</span>
              {label === 'Doctor Verification' && doctorsPending.length > 0 && <em>{doctorsPending.length}</em>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <b>Need some help?</b>
            <p>Visit our help centre for support and guidance.</p>
            <button onClick={() => notify('Help centre will be available soon.')}>Get support <ArrowRight size={13} /></button>
          </div>
          <button className={`nav-link ${page === 'Settings' ? 'active' : ''}`} onClick={() => go('Settings')}>
            <Settings size={18} />Settings
          </button>
          <button className="nav-link logout-link" onClick={() => setLogoutModal(true)}>
            <LogOut size={18} />Sign out
          </button>
          <div className="sidebar-foot">© 2026 MedConnect <span>v1.2.0</span></div>
        </div>
      </aside>

      {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="top-left">
            <button className="hamburger" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14} /> <b>{page}</b></div>
          </div>

          <div className="top-actions">
            <div className="top-search">
              <Search size={16} />
              <input placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)} />
              <kbd>⌘ K</kbd>
              {quickSearchItems.length > 0 && (
                <div className="global-search-results">
                  {quickSearchItems.map((item, idx) => (
                    <button key={idx} type="button" onClick={item.action}>
                      <span>{item.label}</span>
                      <small>{item.kind}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="icon-button notification" onClick={() => notify('You are all caught up!')}>
              <Bell size={18} /><i />
            </button>

            <ThemePalette theme={theme} setTheme={setTheme} />

            <div className="top-divider" />

            <div className="profile-menu-wrap">
              <button className="profile-mini" onClick={() => setProfileMenuOpen(v => !v)}>
                <Avatar initials={getInitials(currentUser.name)} size="sm" />
                <span>
                  <b>{currentUser.name}</b>
                  <small>{role}</small>
                </span>
                <ChevronDown size={14} />
              </button>
              {profileMenuOpen && (
                <div className="profile-dropdown">
                  <div className="profile-dropdown-head">
                    <b>{currentUser.name}</b>
                    <small>{currentUser.email}</small>
                  </div>
                  <button onClick={() => go('Profile')}><User size={14} /> My Profile</button>
                  <button onClick={() => { setProfileMenuOpen(false); setCurrentUser(null); setAuthMode('signup'); }}>
                    <UserPlus size={14} /> Create new account
                  </button>
                  <button className="danger" onClick={() => { setProfileMenuOpen(false); setLogoutModal(true); }}>
                    <LogOut size={14} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page-content">
          {page === 'Overview' && role === 'Patient' && (
            <PatientOverview user={currentUser} go={go} appointments={myAppointments} records={myRecords} doctors={doctors} bookDoctor={bookDoctor} consultDoctor={startConsult} whatsappDoctor={d => whatsappDoctor(d)} />
          )}
          {page === 'Overview' && role === 'Doctor' && (
            <DoctorOverview user={currentUser} go={go} appointments={appointments} />
          )}
          {page === 'Overview' && role === 'Administrator' && (
            <AdminOverview go={go} pending={doctorsPending} appointments={appointments} doctors={doctors} accounts={accounts} />
          )}

          {page === 'Find a Doctor' && (
            <DoctorDirectory
              doctors={filteredDoctors}
              specialties={specialties}
              query={doctorQuery}
              setQuery={setDoctorQuery}
              city={city}
              setCity={setCity}
              specialty={specialty}
              setSpecialty={setSpecialty}
              availabilityOnly={availabilityOnly}
              setAvailabilityOnly={setAvailabilityOnly}
              bookDoctor={bookDoctor}
              consultDoctor={startConsult}
              whatsappDoctor={d => whatsappDoctor(d)}
              locationQuery={locationQuery}
              setLocationQuery={setLocationQuery}
              placeResults={placeResults}
              placeLoading={placeLoading}
              placeError={placeError}
              handlePlaceSearch={handlePlaceSearch}
              choosePlace={choosePlace}
              selectedPlace={selectedPlace}
              detectLocation={detectLocation}
            />
          )}

          {(page === 'Appointments' || page === 'My Appointments') && (
            <Appointments appointments={myAppointments} setAppointments={setAppointments} role={role} go={go} notify={notify} />
          )}

          {(page === 'Medical Records' || page === 'Patient Records') && (
            role === 'Patient' ? (
              <MedicalFolders
                currentUser={currentUser}
                folders={folders}
                setFolders={setFolders}
                records={records}
                setRecords={setRecords}
                notify={notify}
              />
            ) : (
              <>
                <PageHeading
                  eyebrow="RESTRICTED CLINICAL ACCESS"
                  title="Patient medical records"
                  description="For patient privacy, records are locked. Enter the patient's 13-digit CNIC to access their folders and reports."
                />
                <CnicLookup
                  accounts={accounts}
                  folders={folders}
                  records={records}
                  notify={notify}
                />
              </>
            )
          )}

          {page === 'Access & Privacy' && <Privacy consent={consent} setConsent={setConsent} notify={notify} />}
          {page === 'AI Health Assistant' && <AIAssistant messages={aiMessages} input={aiInput} setInput={setAiInput} send={sendAI} loading={aiLoading} />}
          {(page === 'Online Consultation' || page === 'Consultations') && (
            <Consultation
              role={role}
              currentUser={currentUser}
              doctors={doctors}
              accounts={accounts}
              consultations={visibleConsultations}
              activeId={activeConsultId}
              setActiveId={setActiveConsultId}
              send={sendConsult}
              setStatus={updateConsultStatus}
              onNew={() => startConsult(null)}
              onStartVideo={setVideoCall}
              onWhatsApp={openWhatsApp}
            />
          )}
          {(page === 'Patient Data' || page === 'My Health Data' || page === 'My Patients') && (
            <PatientData
              role={role}
              currentUser={currentUser}
              accounts={accounts}
              folders={folders}
              records={records}
              appointments={appointments}
              consultations={consultations}
              notify={notify}
              onWhatsApp={openWhatsApp}
            />
          )}
          {page === 'My Schedule' && <Schedule notify={notify} />}
          {page === 'Doctor Verification' && (
            <DoctorVerification
              pending={doctorsPending}
              approve={approveDoctor}
              reject={id => { setDoctorsPending(v => v.filter(d => d.id !== id)); notify('Registration request rejected.'); }}
              notify={notify}
            />
          )}
          {page === 'User Management' && <UserManagement accounts={accounts} setAccounts={setAccounts} notify={notify} />}
          {page === 'Master Data' && <MasterData specialties={specialties} setSpecialties={setSpecialties} notify={notify} />}
          {page === 'Analytics' && <AdminOverview go={go} pending={doctorsPending} appointments={appointments} doctors={doctors} accounts={accounts} />}
          {(page === 'Profile' || page === 'Settings') && (
            <Profile user={currentUser} role={role} onSave={updateCurrentProfile} onLogout={() => setLogoutModal(true)} />
          )}
        </div>
      </main>

      {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}

      {modal === 'booking' && selectedDoctor && (
        <div className="modal-backdrop" onClick={() => setModal('')}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div><span className="eyebrow">NEW APPOINTMENT</span><h2>Book a consultation</h2></div>
              <button className="icon-button" onClick={() => setModal('')}><X size={19} /></button>
            </div>
            <div className="doctor-modal">
              <Avatar initials={selectedDoctor.initials} color={selectedDoctor.color} />
              <div><b>{selectedDoctor.name}</b><span>{selectedDoctor.specialty} · {selectedDoctor.hospital}</span></div>
              <Badge tone="green">Verified</Badge>
            </div>
            <form onSubmit={confirmBooking} className="booking-form">
              <label>Appointment type
                <select name="type"><option>Video consultation</option><option>WhatsApp online checkup</option><option>In-person visit</option></select>
              </label>
              <div className="form-grid">
                <label>Preferred date<input name="date" type="date" required min="2026-11-27" /></label>
                <label>Preferred time
                  <select name="time">
                    <option>10:00 AM</option><option>11:30 AM</option><option>2:00 PM</option><option>4:30 PM</option><option>6:00 PM</option>
                  </select>
                </label>
              </div>
              <label>Reason for visit<textarea placeholder="Briefly describe what you would like to discuss..." rows="3" /></label>
              <div className="modal-note"><ShieldCheck size={16} /> Your appointment details are kept private and secure.</div>
              <button className="btn-primary full" type="submit">Confirm appointment <ArrowRight size={16} /></button>
            </form>
          </div>
        </div>
      )}

      {modal === 'consult' && (
        <NewConsultation
          doctors={doctors}
          defaultDoctor={consultTarget}
          onSubmit={createConsultation}
          onClose={() => { setModal(''); setConsultTarget(null); }}
        />
      )}

      {videoCall && (
        <div className="modal-backdrop" onClick={() => setVideoCall(null)}>
          <div className="modal small-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div><span className="eyebrow">VIDEO CONSULTATION</span><h2>{videoCall.name}</h2></div>
              <button className="icon-button" onClick={() => setVideoCall(null)}><X size={18} /></button>
            </div>
            <div className="doctor-modal">
              <Avatar initials={videoCall.initials} color={videoCall.color} />
              <div><b>Demo Room Ready</b><span>Frontend preview only. A real video provider is needed for live calls.</span></div>
              <Badge tone="green" dot>Live</Badge>
            </div>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setVideoCall(null)}>Close</button>
              <button className="btn-danger" onClick={() => { setVideoCall(null); notify('Video call ended.'); }}>End call</button>
            </div>
          </div>
        </div>
      )}

      {logoutModal && (
        <div className="modal-backdrop" onClick={() => setLogoutModal(false)}>
          <div className="modal small-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h2>Sign out?</h2>
              <button className="icon-button" onClick={() => setLogoutModal(false)}><X size={18} /></button>
            </div>
            <p className="muted">You will be signed out of <b>{currentUser.name}</b> ({role}). You can sign back in or create a new account anytime.</p>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setLogoutModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={performLogout}><LogOut size={14} /> Sign out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AuthScreen({ mode, setMode, theme, setTheme, specialties, onSignIn, onCreateAccount, onQuickDemo }) {
  const [email, setEmail] = useState('muazzam@example.com');
  const [password, setPassword] = useState('password123');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const [signupRole, setSignupRole] = useState('Patient');
  const [name, setName] = useState('');
  const [cnic, setCnic] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('Cardiologist');
  const [hospital, setHospital] = useState('');
  const [experience, setExperience] = useState('');
  const [fee, setFee] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'signin') {
      const err = onSignIn(email, password);
      if (err) setError(err);
    } else {
      if (!name.trim() || !email.trim() || password.length < 6) {
        setError('Please enter your full name, valid email, and a password of at least 6 characters.');
        return;
      }
      if (!isValidCnic(cnic)) {
        setError('Please enter your 13-digit CNIC number, e.g. 37301-1234567-1.');
        return;
      }
      if (whatsapp.trim() && !normalizePhone(whatsapp)) {
        setError('That WhatsApp number does not look valid. Use a format like +92 300 1234567.');
        return;
      }
      const err = onCreateAccount({ name, cnic, email, password, role: signupRole, phone, whatsapp, city, specialty, hospital, experience, fee });
      if (err) setError(err);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-topbar">
        <div className="brand" style={{ padding: 0 }}>
          <div className="brand-mark"><HeartPulse size={22} /></div>
          <div><b>Med<span>Connect</span></b><small>HEALTHCARE, CONNECTED</small></div>
        </div>
        <ThemePalette theme={theme} setTheme={setTheme} />
      </div>

      <div className="auth-card">
        <div className="auth-left">
          <div>
            <span className="banner-kicker"><Heart size={13} /> DIGITAL HEALTHCARE PORTAL</span>
            <h1>Your care team, records, and consultations <span>in one place.</span></h1>
            <p>Switch themes anytime, create a Patient, Doctor, or Admin account, and explore the full interactive MedConnect interface.</p>
          </div>
          <div className="auth-features">
            <div className="auth-feature">
              <div className="auth-feature-icon"><Stethoscope size={16} /></div>
              <div><b>Find Verified Specialists</b><small>Search by city, hospital, and real-time availability</small></div>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon"><ShieldCheck size={16} /></div>
              <div><b>Consent-First Health Records</b><small>You control which doctors can view your history</small></div>
            </div>
            <div className="auth-feature">
              <div className="auth-feature-icon"><Sparkles size={16} /></div>
              <div><b>AI Health Assistant</b><small>Prepare questions and understand lab reports</small></div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-tabs">
            <button type="button" className={mode === 'signin' ? 'active' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button>
            <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); setEmail(''); setPassword(''); }}>Create account</button>
          </div>

          <h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2>
          <p className="auth-sub">
            {mode === 'signin'
              ? 'Sign in with your MedConnect account or use a quick demo role.'
              : 'Set up a new local account — saved right in your browser.'}
          </p>

          {mode === 'signup' && (
            <div className="role-pills">
              {['Patient', 'Doctor', 'Administrator'].map(r => (
                <button key={r} type="button" className={`role-pill ${signupRole === r ? 'active' : ''}`} onClick={() => setSignupRole(r)}>
                  {r === 'Patient' && <User size={13} />}
                  {r === 'Doctor' && <Stethoscope size={13} />}
                  {r === 'Administrator' && <Shield size={13} />}
                  {r}
                </button>
              ))}
            </div>
          )}

          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && (
              <label>Full name
                <input value={name} onChange={e => setName(e.target.value)} placeholder={signupRole === 'Doctor' ? 'Dr. Ali Raza' : 'Your full name'} required />
              </label>
            )}

            {mode === 'signup' && (
              <label>CNIC number
                <input value={cnic} onChange={e => setCnic(formatCnic(e.target.value))} placeholder="37301-1234567-1" inputMode="numeric" maxLength={15} autoComplete="off" required />
                <small className="field-hint">13 digits. Used to identify your health file. It is hidden (masked) from most screens.</small>
              </label>
            )}

            <label>Email address
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" required />
            </label>

            <label>Password
              <div className="pw-wrap">
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 characters" required />
                <button type="button" className="pw-toggle" onClick={() => setShowPw(v => !v)} aria-label="Toggle password">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>

            {mode === 'signup' && (
              <>
                <div className="form-grid">
                  <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 0000000" /></label>
                  <label>City<input value={city} onChange={e => setCity(e.target.value)} placeholder="Islamabad" /></label>
                </div>
                <label>WhatsApp number (for online checkups)
                  <input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="Leave empty to use your phone number" inputMode="tel" />
                </label>
                {signupRole === 'Doctor' && (
                  <>
                    <div className="form-grid">
                      <label>Specialization
                        <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
                          {specialties.slice(1).map(s => <option key={s}>{s}</option>)}
                        </select>
                      </label>
                      <label>Consultation fee<input value={fee} onChange={e => setFee(e.target.value)} placeholder="Rs. 1,500" /></label>
                    </div>
                    <div className="form-grid">
                      <label>Hospital / Clinic<input value={hospital} onChange={e => setHospital(e.target.value)} placeholder="Shifa International" /></label>
                      <label>Experience<input value={experience} onChange={e => setExperience(e.target.value)} placeholder="6 years" /></label>
                    </div>
                  </>
                )}
              </>
            )}

            {error && <div className="auth-error"><AlertCircle size={14} />{error}</div>}

            <button className="btn-primary full" type="submit">
              {mode === 'signin' ? 'Sign in to workspace' : `Create ${signupRole} account`} <ArrowRight size={15} />
            </button>
          </form>

          <div className="demo-quick">
            <span>QUICK DEMO ACCESS (NO BACKEND NEEDED)</span>
            <div className="demo-quick-row">
              <button type="button" onClick={() => onQuickDemo('Patient')}>Patient Demo</button>
              <button type="button" onClick={() => onQuickDemo('Doctor')}>Doctor Demo</button>
              <button type="button" onClick={() => onQuickDemo('Administrator')}>Admin Demo</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function PatientOverview({ user, go, appointments, records, doctors, bookDoctor, consultDoctor, whatsappDoctor }) {
  const firstName = (user?.name || 'Patient').split(' ')[0];
  return (
    <>
      <PageHeading
        eyebrow="FRIDAY, NOVEMBER 27, 2026"
        title={`Good evening, ${firstName} 👋`}
        description="Here's what's happening with your health today."
        action={<button className="btn-primary" onClick={() => go('Find a Doctor')}><Plus size={16} /> Book an appointment</button>}
      />
      <div className="welcome-banner">
        <div className="welcome-copy">
          <span className="banner-kicker"><Heart size={13} /> YOUR HEALTH, ALL IN ONE PLACE</span>
          <h2>Better care starts with<br /><em>being connected.</em></h2>
          <p>Keep your health records close, stay in touch with your doctors, and take charge of your wellbeing.</p>
          <button className="banner-btn" onClick={() => go('Medical Records')}>Explore health records <ArrowRight size={15} /></button>
        </div>
        <div className="banner-art">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-card">
            <div className="art-heart"><HeartPulse size={31} /></div>
            <div><b>Health overview</b><small>All looking good</small></div>
            <Badge tone="green">Healthy</Badge>
          </div>
          <div className="art-float"><Activity size={17} /><span><b>98%</b><small>Health score</small></span></div>
        </div>
      </div>

      <div className="stats-grid">
        <Stat label="Upcoming appointments" value={appointments.filter(a => a.status !== 'Cancelled').length} change="Stay on track" icon={CalendarDays} />
        <Stat label="Medical records" value={records.length.toString().padStart(2, '0')} change="All in one place" icon={FileText} tone="blue" />
        <Stat label="Connected doctors" value={doctors.length.toString().padStart(2, '0')} change="Care team" icon={Stethoscope} tone="purple" />
        <Stat label="Health profile" value="92%" change="Almost complete" icon={HeartPulse} tone="peach" />
      </div>

      <div className="dashboard-grid">
        <section className="panel appointments-panel">
          <div className="panel-heading">
            <div><h3>Upcoming appointments</h3><p>Your next visits and consultations</p></div>
            <button className="text-link" onClick={() => go('Appointments')}>View all <ArrowRight size={14} /></button>
          </div>
          {appointments.slice(0, 3).map(a => <AppointmentRow key={a.id} a={a} />)}
          <button className="panel-footer-link" onClick={() => go('Appointments')}>See appointment history <ArrowRight size={14} /></button>
        </section>
        <section className="panel quick-panel">
          <div className="panel-heading"><div><h3>Quick actions</h3><p>What would you like to do?</p></div></div>
          <div className="quick-grid">
            <QuickAction icon={Search} title="Find a doctor" desc="Browse specialists" onClick={() => go('Find a Doctor')} tone="mint" />
            <QuickAction icon={CloudUpload} title="Upload a report" desc="Add a medical file" onClick={() => go('Medical Records')} tone="blue" />
            <QuickAction icon={MessageCircle} title="Consult online" desc="Talk to your doctor" onClick={() => go('Online Consultation')} tone="purple" />
            <QuickAction icon={Sparkles} title="Ask AI assistant" desc="Get health guidance" onClick={() => go('AI Health Assistant')} tone="peach" />
          </div>
        </section>
      </div>

      <section className="panel recommended-panel">
        <div className="panel-heading">
          <div><h3>Recommended doctors</h3><p>Connect with trusted healthcare professionals</p></div>
          <button className="text-link" onClick={() => go('Find a Doctor')}>Explore doctors <ArrowRight size={14} /></button>
        </div>
        <div className="doctor-mini-grid">
          {doctors.slice(0, 3).map(d => <DoctorCard key={d.id} doctor={d} onBook={() => bookDoctor(d)} onConsult={() => consultDoctor(d)} onWhatsApp={() => whatsappDoctor(d)} />)}
        </div>
      </section>
    </>
  );
}

function QuickAction({ icon: Icon, title, desc, onClick, tone }) {
  return (
    <button className="quick-action" onClick={onClick}>
      <span className={`quick-icon ${tone}`}><Icon size={18} /></span>
      <span><b>{title}</b><small>{desc}</small></span>
      <ChevronRight size={16} />
    </button>
  );
}

function AppointmentRow({ a }) {
  const tone = a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber';
  return (
    <div className="appointment-row">
      <Avatar initials={a.initials} color={a.color} />
      <div className="appointment-info"><b>{a.doctor}</b><span>{a.specialty}</span></div>
      <div className="appointment-date"><b>{a.date}</b><span><Clock size={12} />{a.time}</span></div>
      <Badge tone={tone} dot>{a.status}</Badge>
    </div>
  );
}

function DoctorCard({ doctor: d, onBook, onConsult, onWhatsApp }) {
  return (
    <div className="doctor-card">
      <div className="doctor-card-top">
        <Avatar initials={d.initials} color={d.color} size="lg" />
        <div className="doctor-rating">★ {d.rating}</div>
      </div>
      <b className="doctor-name">{d.name}</b>
      <span className="doctor-specialty">{d.specialty}</span>
      <div className="doctor-location"><MapPin size={13} />{d.city} · {d.hospital}</div>
      <div className="doctor-card-bottom">
        <div><b>{d.fee}</b><small>per consultation</small></div>
        <button className="btn-small" onClick={onBook}>Book now</button>
      </div>
      {(onConsult || onWhatsApp) && (
        <div className="doctor-card-actions">
          {onConsult && <button type="button" className="btn-outline btn-xs" onClick={onConsult}><Video size={12} /> Consult online</button>}
          {onWhatsApp && <button type="button" className="btn-whatsapp btn-xs" onClick={onWhatsApp}><MessageCircle size={12} /> WhatsApp</button>}
        </div>
      )}
    </div>
  );
}

function DoctorDirectory({
  doctors, specialties, query, setQuery, city, setCity, specialty, setSpecialty,
  availabilityOnly, setAvailabilityOnly, bookDoctor, consultDoctor, whatsappDoctor, locationQuery, setLocationQuery,
  placeResults, placeLoading, placeError, handlePlaceSearch, choosePlace, selectedPlace, detectLocation
}) {
  return (
    <>
      <PageHeading eyebrow="CARE THAT COMES TO YOU" title="Find your doctor" description="Discover trusted specialists and book an appointment that works for you." />
      <div className="location-search-panel">
        <div className="location-search-copy">
          <div className="location-icon"><MapPinned size={20} /></div>
          <div><b>Search for a place</b><p>Enter a city, area, hospital, or landmark to find healthcare near that location.</p></div>
        </div>
        <form className="location-form" onSubmit={handlePlaceSearch}>
          <div className="location-input">
            <MapPin size={17} />
            <input value={locationQuery} onChange={e => setLocationQuery(e.target.value)} placeholder="Type a place e.g. Islamabad, Attock, Shifa Hospital" />
            <button type="button" className="locate-btn" onClick={detectLocation} title="Use my location"><Navigation size={16} /></button>
          </div>
          <button className="btn-primary" type="submit" disabled={placeLoading}>
            {placeLoading ? 'Searching...' : 'Search place'} <Search size={15} />
          </button>
        </form>
        {placeError && <div className="inline-error"><AlertCircle size={14} />{placeError}</div>}
        {placeResults.length > 0 && (
          <div className="place-results">
            {placeResults.map(p => (
              <button key={p.place_id} type="button" onClick={() => choosePlace(p)}>
                <MapPin size={15} /><span>{p.display_name}</span><ChevronRight size={14} />
              </button>
            ))}
          </div>
        )}
        {selectedPlace && <div className="selected-place"><CheckCircle2 size={14} /> Selected place: <b>{selectedPlace.display_name}</b></div>}
      </div>

      <div className="directory-toolbar">
        <div className="directory-search">
          <Search size={17} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search doctor, hospital or specialty..." />
        </div>
        <div className="select-wrap"><MapPin size={15} /><input value={city} onChange={e => setCity(e.target.value)} placeholder="City" /></div>
        <div className="select-wrap">
          <Stethoscope size={15} />
          <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
            {specialties.map(s => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown size={13} />
        </div>
        <label className="available-toggle">
          <input type="checkbox" checked={availabilityOnly} onChange={e => setAvailabilityOnly(e.target.checked)} />
          <span className="fake-check"><Check size={12} /></span>Available now
        </label>
      </div>

      <div className="directory-heading">
        <div><b>{doctors.length} doctors found</b><span> · Verified healthcare professionals</span></div>
      </div>

      <div className="doctor-results">
        {doctors.map(d => (
          <div className="doctor-result" key={d.id}>
            <Avatar initials={d.initials} color={d.color} size="xl" />
            <div className="doctor-result-main">
              <div className="doctor-result-title"><b>{d.name}</b><Badge tone="green"><ShieldCheck size={11} /> Verified</Badge></div>
              <span className="doctor-result-specialty">{d.specialty} <i>·</i> {d.experience} experience</span>
              <span className="doctor-result-location"><Hospital size={13} />{d.hospital} <i>·</i> <MapPin size={13} />{d.city}</span>
              <span className="doctor-next"><Clock size={13} /> Next available: {d.next}</span>
            </div>
            <div className="doctor-result-side">
              <b>★ {d.rating}</b>
              <strong>{d.fee}</strong>
              <small>per consultation</small>
              <button className="btn-primary" onClick={() => bookDoctor(d)}>Book appointment <ArrowRight size={14} /></button>
              <div className="result-actions">
                <button type="button" className="btn-outline btn-xs" onClick={() => consultDoctor(d)}><Video size={12} /> Consult online</button>
                <button type="button" className="btn-whatsapp btn-xs" onClick={() => whatsappDoctor(d)}><MessageCircle size={12} /> WhatsApp</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {doctors.length === 0 && (
        <div className="empty-state">
          <Search size={28} /><h3>No doctors match your filters</h3>
          <p>Try changing your city, specialty, or search terms.</p>
        </div>
      )}
    </>
  );
}

function Appointments({ appointments, setAppointments, role, go, notify }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const shown = useMemo(
    () => statusFilter === 'All' ? appointments : appointments.filter(a => a.status === statusFilter),
    [appointments, statusFilter]
  );

  const updateStatus = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    notify(`Appointment marked as ${status}.`);
  };

  return (
    <>
      <PageHeading
        eyebrow="YOUR CARE SCHEDULE"
        title={role === 'Patient' ? 'Appointments' : 'Appointment management'}
        description="Keep track of upcoming visits, consultations, and appointment history."
        action={<button className="btn-primary" onClick={() => go(role === 'Patient' ? 'Find a Doctor' : 'My Schedule')}><Plus size={16} /> New appointment</button>}
      />
      <div className="stats-grid compact-stats">
        <Stat label="Total appointments" value={appointments.length} icon={CalendarDays} />
        <Stat label="Confirmed" value={appointments.filter(a => a.status === 'Confirmed').length} icon={CheckCircle2} tone="blue" />
        <Stat label="Pending requests" value={appointments.filter(a => a.status === 'Pending').length} icon={Clock} tone="peach" />
        <Stat label="Completed" value={appointments.filter(a => a.status === 'Completed').length + 8} icon={ClipboardList} tone="purple" />
      </div>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>All appointments</h3><p>Your scheduled consultations and visits</p></div>
          <select className="simple-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>All</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>DOCTOR</th><th>DATE & TIME</th><th>CONSULTATION</th><th>STATUS</th><th>ACTION</th></tr>
            </thead>
            <tbody>
              {shown.map(a => (
                <tr key={a.id}>
                  <td>
                    <div className="table-person">
                      <Avatar initials={a.initials} color={a.color} size="sm" />
                      <span><b>{a.doctor}</b><small>{a.specialty}</small></span>
                    </div>
                  </td>
                  <td><b>{a.date}</b><small className="table-sub">{a.time}</small></td>
                  <td>{a.type}</td>
                  <td>
                    <Badge tone={a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber'} dot>
                      {a.status}
                    </Badge>
                  </td>
                  <td>
                    <div className="table-actions-row">
                      {role === 'Doctor' && a.status === 'Pending' && (
                        <button className="table-action" onClick={() => updateStatus(a.id, 'Confirmed')}><Check size={14} /> Confirm</button>
                      )}
                      {a.type === 'Video consultation' && a.status === 'Confirmed' && (
                        <button className="table-action" onClick={() => go(role === 'Doctor' ? 'Consultations' : 'Online Consultation')}><Video size={14} /> Join</button>
                      )}
                      {a.status !== 'Cancelled' && a.status !== 'Completed' && (
                        <button className="table-action danger" onClick={() => updateStatus(a.id, 'Cancelled')}><X size={14} /> Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function Privacy({ consent, setConsent, notify }) {
  return (
    <>
      <PageHeading eyebrow="YOUR DATA, YOUR DECISION" title="Access & privacy" description="You are in control of which doctors can view your medical history." />
      <div className="privacy-hero">
        <div className="privacy-shield"><ShieldCheck size={27} /></div>
        <div><h3>Your health data belongs to you.</h3><p>Grant access only to doctors involved in your care. You can revoke permissions at any time.</p></div>
        <Badge tone="green">Protected</Badge>
      </div>
      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>Doctors with access</h3><p>Review and manage your active medical record permissions.</p></div>
          <Badge tone="blue">{consent.filter(c => c.active).length} active permissions</Badge>
        </div>
        {consent.map((c, i) => (
          <div className="consent-row" key={i}>
            <Avatar initials={c.doctor.split(' ').slice(1).map(x => x[0]).join('')} color={i ? 'blue' : 'mint'} />
            <div className="consent-info"><b>{c.doctor}</b><span>{c.specialty} · {c.access}</span><small>Access expires {c.expires}</small></div>
            <Badge tone={c.active ? 'green' : 'gray'} dot>{c.active ? 'Active' : 'Revoked'}</Badge>
            <button
              className={c.active ? 'btn-danger' : 'btn-outline'}
              onClick={() => {
                setConsent(v => v.map((x, j) => i === j ? { ...x, active: !x.active } : x));
                notify(c.active ? `Revoked access for ${c.doctor}.` : `Restored access for ${c.doctor}.`);
              }}
            >
              {c.active ? 'Revoke access' : 'Restore access'}
            </button>
          </div>
        ))}
      </section>
      <div className="privacy-footnote"><LockKeyhole size={17} /><p><b>Access activity is logged.</b> MedConnect records when authorized doctors access your health documents to support transparency and accountability.</p></div>
    </>
  );
}

function AIAssistant({ messages, input, setInput, send, loading }) {
  return (
    <>
      <PageHeading eyebrow="MEDCONNECT INTELLIGENCE" title="AI health assistant" description="A helpful place to ask general health questions and understand health information." />
      <div className="ai-disclaimer"><AlertCircle size={17} /><span><b>Important:</b> AI responses are informational only, may be inaccurate, and do not replace diagnosis or treatment from a qualified healthcare professional. For emergencies, contact local emergency services.</span></div>
      <div className="ai-layout">
        <section className="panel ai-chat-panel">
          <div className="ai-chat-head">
            <div className="ai-avatar"><Sparkles size={20} /></div>
            <div><b>MedConnect AI</b><span><i /> Assistant is ready</span></div>
            <Badge tone="blue">AI ASSISTANT</Badge>
          </div>
          <div className="ai-messages">
            {messages.map((m, i) => (
              <div className={`ai-message ${m.role}`} key={i}>
                {m.role === 'assistant' && <div className="ai-message-icon"><Bot size={15} /></div>}
                <div className="ai-bubble">{m.content}</div>
              </div>
            ))}
            {loading && <div className="ai-message assistant"><div className="ai-message-icon"><Bot size={15} /></div><div className="ai-bubble typing"><i /><i /><i /></div></div>}
          </div>
          <form className="ai-compose" onSubmit={send}>
            <textarea rows="1" value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a health question..." onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(e); } }} />
            <button type="submit" disabled={!input.trim() || loading}><Send size={17} /></button>
            <small>AI can make mistakes. Verify important information with your doctor.</small>
          </form>
        </section>
        <aside className="ai-side">
          <div className="panel ai-tips">
            <div className="ai-side-icon"><Sparkles size={19} /></div>
            <h3>What can I help with?</h3>
            <p>Try asking me about:</p>
            {['What does a CBC blood test measure?', 'How can I prepare for a cardiologist visit?', 'What questions should I ask my doctor?', 'Explain common blood pressure terms'].map(t => (
              <button key={t} onClick={() => setInput(t)}>{t}<ArrowRight size={13} /></button>
            ))}
          </div>
          <div className="ai-safety"><ShieldCheck size={17} /><b>Your privacy matters</b><p>Do not share passwords, identity numbers, or sensitive personal details in chat.</p></div>
        </aside>
      </div>
    </>
  );
}

function DoctorOverview({ user, go, appointments }) {
  return (
    <>
      <PageHeading
        eyebrow="DOCTOR WORKSPACE"
        title={`Welcome back, ${user?.name || 'Dr. Ayesha'}`}
        description="Here's your practice overview for today."
        action={<button className="btn-primary" onClick={() => go('My Schedule')}><Calendar size={16} /> Manage schedule</button>}
      />
      <div className="stats-grid">
        <Stat label="Today's appointments" value={appointments.length.toString().padStart(2, '0')} change="2 more than yesterday" icon={CalendarDays} />
        <Stat label="Total patients" value="246" change="12 new this month" icon={Users} tone="blue" />
        <Stat label="Pending requests" value={appointments.filter(a => a.status === 'Pending').length.toString().padStart(2, '0')} change="Needs your attention" icon={Clock} tone="peach" />
        <Stat label="Patient rating" value="4.9/5" change="Excellent feedback" icon={Heart} tone="purple" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><h3>Today's schedule</h3><p>Your upcoming patient appointments</p></div><button className="text-link" onClick={() => go('My Appointments')}>View calendar <ArrowRight size={14} /></button></div>
          {appointments.slice(0, 3).map(a => <AppointmentRow key={a.id} a={a} />)}
        </section>
        <section className="panel quick-panel">
          <div className="panel-heading"><div><h3>Clinical workspace</h3><p>Common tasks and tools</p></div></div>
          <div className="quick-grid">
            <QuickAction icon={Database} title="Patient data" desc="CNIC lookup" onClick={() => go('Patient Data')} tone="mint" />
            <QuickAction icon={FileText} title="Patient records" desc="CNIC-locked files" onClick={() => go('Patient Records')} tone="blue" />
            <QuickAction icon={MessageCircle} title="Consultations" desc="Open patient chats" onClick={() => go('Consultations')} tone="purple" />
            <QuickAction icon={Clock} title="My schedule" desc="Manage availability" onClick={() => go('My Schedule')} tone="peach" />
          </div>
        </section>
      </div>
      <section className="panel doctor-reminder"><ShieldCheck size={20} /><div><b>Patient CNIC is required before viewing medical history</b><span>Enter the patient&apos;s 13-digit CNIC in Patient Records to unlock their folders.</span></div></section>
    </>
  );
}

function AdminOverview({ go, pending, appointments, doctors, accounts }) {
  return (
    <>
      <PageHeading
        eyebrow="PLATFORM CONTROL CENTRE"
        title="Administrator overview"
        description="Monitor MedConnect activity and manage your healthcare network."
        action={<button className="btn-primary" onClick={() => go('Doctor Verification')}><UserCheck size={16} /> Review applications</button>}
      />
      <div className="stats-grid">
        <Stat label="Registered users" value={accounts.length} change="Live accounts" icon={Users} />
        <Stat label="Verified doctors" value={doctors.length} change="Active directory" icon={Stethoscope} tone="blue" />
        <Stat label="Appointments" value={appointments.length + 1240} change="Across all cities" icon={CalendarDays} tone="purple" />
        <Stat label="Pending verifications" value={pending.length.toString().padStart(2, '0')} change="Requires review" icon={ShieldCheck} tone="peach" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><h3>Doctor verification queue</h3><p>Review new doctor registration requests</p></div><button className="text-link" onClick={() => go('Doctor Verification')}>View all <ArrowRight size={14} /></button></div>
          {pending.length ? pending.map(d => (
            <div className="appointment-row" key={d.id}>
              <Avatar initials={d.initials} color="blue" />
              <div className="appointment-info"><b>{d.name}</b><span>{d.specialty} · {d.city}</span></div>
              <Badge tone="amber">Pending</Badge>
            </div>
          )) : <div className="empty-inline">No pending doctor applications.</div>}
        </section>
        <section className="panel">
          <div className="panel-heading"><div><h3>Platform overview</h3><p>Account and master data management</p></div></div>
          <div className="admin-shortcuts">
            <QuickAction icon={Users} title="User management" desc="Manage patient and doctor accounts" onClick={() => go('User Management')} tone="mint" />
            <QuickAction icon={Hospital} title="Master data" desc="Cities, hospitals, specializations" onClick={() => go('Master Data')} tone="blue" />
            <QuickAction icon={Activity} title="Analytics" desc="Usage and appointment statistics" onClick={() => go('Analytics')} tone="purple" />
          </div>
        </section>
      </div>
    </>
  );
}

function DoctorVerification({ pending, approve, reject, notify }) {
  return (
    <>
      <PageHeading eyebrow="ADMINISTRATION" title="Doctor verification" description="Verify professional credentials before activating doctor accounts." />
      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>Registration requests <span className="count-pill">{pending.length}</span></h3><p>Review submitted doctor credentials and details.</p></div>
          <Badge tone="amber">{pending.length} pending</Badge>
        </div>
        {pending.length ? pending.map(d => (
          <div className="verification-row" key={d.id}>
            <Avatar initials={d.initials} color="blue" />
            <div className="verification-info"><b>{d.name}</b><span>{d.specialty} · {d.city}</span><small>Submitted {d.submitted} · Credentials awaiting review</small></div>
            <button className="btn-outline" onClick={() => notify(`Verified PMDC license preview for ${d.name}.`)}>View credentials <Eye size={14} /></button>
            <button className="btn-danger" onClick={() => reject(d.id)}>Reject</button>
            <button className="btn-primary" onClick={() => approve(d.id)}><Check size={15} /> Approve</button>
          </div>
        )) : (
          <div className="empty-state"><CheckCircle2 size={28} /><h3>You're all caught up</h3><p>There are no doctor applications waiting for review.</p></div>
        )}
      </section>
    </>
  );
}

function Schedule({ notify }) {
  const defaultDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, i) => ({
    day, enabled: i < 6, start: '09:00', end: '17:00'
  }));
  const [days, setDays] = useState(() => readStorage('medconnect_schedule', defaultDays));

  const save = () => {
    writeStorage('medconnect_schedule', days);
    notify('Your schedule changes have been saved.');
  };

  return (
    <>
      <PageHeading
        eyebrow="AVAILABILITY MANAGEMENT"
        title="My schedule"
        description="Set your consultation hours and manage the time slots patients can book."
        action={<button className="btn-primary" onClick={save}>Save changes</button>}
      />
      <section className="panel schedule-panel">
        <h3>Weekly availability</h3>
        <p>Choose the days and hours you are available for appointments.</p>
        {days.map((d, i) => (
          <div className="schedule-day" key={d.day}>
            <label>
              <input type="checkbox" checked={d.enabled} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, enabled: e.target.checked } : x))} />
              <b>{d.day}</b>
            </label>
            <span>
              {!d.enabled ? 'Unavailable' : (
                <>
                  <input type="time" value={d.start} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, start: e.target.value } : x))} />
                  {' to '}
                  <input type="time" value={d.end} onChange={e => setDays(v => v.map((x, j) => i === j ? { ...x, end: e.target.value } : x))} />
                </>
              )}
            </span>
          </div>
        ))}
      </section>
    </>
  );
}

function UserManagement({ accounts, setAccounts, notify }) {
  const [q, setQ] = useState('');
  const filtered = accounts.filter(a => !q || `${a.name} ${a.email} ${a.role}`.toLowerCase().includes(q.toLowerCase()));

  const toggleStatus = (id) => {
    setAccounts(prev => prev.map(a => a.id === id ? { ...a, status: a.status === 'Active' ? 'Suspended' : 'Active' } : a));
    notify('User account status updated.');
  };

  return (
    <>
      <PageHeading eyebrow="ADMINISTRATION" title="User management" description="View, manage, suspend, or activate patient and doctor accounts." />
      <div className="stats-grid compact-stats">
        <Stat label="All users" value={accounts.length} icon={Users} />
        <Stat label="Patients" value={accounts.filter(a => a.role === 'Patient').length} icon={User} tone="blue" />
        <Stat label="Doctors" value={accounts.filter(a => a.role === 'Doctor').length} icon={Stethoscope} tone="purple" />
        <Stat label="Suspended" value={accounts.filter(a => a.status === 'Suspended').length} icon={Shield} tone="peach" />
      </div>
      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>Registered accounts</h3><p>Live accounts in this browser session</p></div>
          <div className="directory-search compact"><Search size={15} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search users..." /></div>
        </div>
        <div className="table-scroll">
          <table>
            <thead><tr><th>USER</th><th>ROLE</th><th>JOINED</th><th>STATUS</th><th>MANAGE</th></tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="table-person">
                      <Avatar initials={getInitials(u.name)} size="sm" />
                      <span><b>{u.name}</b><small>{u.email} · CNIC {maskCnic(u.cnic)}</small></span>
                    </div>
                  </td>
                  <td>{u.role}</td>
                  <td>{u.joined}</td>
                  <td><Badge tone={u.status === 'Active' ? 'green' : 'red'} dot>{u.status}</Badge></td>
                  <td>
                    <button className={`table-action ${u.status === 'Active' ? 'danger' : ''}`} onClick={() => toggleStatus(u.id)}>
                      {u.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function MasterData({ specialties, setSpecialties, notify }) {
  const [cities, setCities] = useState(['Islamabad', 'Rawalpindi', 'Attock', 'Peshawar', 'Lahore', 'Karachi']);
  const [newCity, setNewCity] = useState('');
  const [newSpec, setNewSpec] = useState('');
  const [hospitals, setHospitals] = useState(['Shifa International Hospital', 'Maryam Memorial Hospital', 'Kulsum International Hospital', 'DHQ Hospital Attock', 'Rehman Medical Institute']);
  const [newHosp, setNewHosp] = useState('');

  return (
    <>
      <PageHeading eyebrow="PLATFORM CONFIGURATION" title="Master data" description="Maintain the cities, specializations, and hospitals available across MedConnect." />
      <div className="master-grid">
        <section className="panel master-panel">
          <div className="panel-heading"><div><h3><MapPin size={17} /> Supported cities</h3><p>Locations for doctor discovery</p></div><Badge tone="blue">{cities.length}</Badge></div>
          <form className="master-add" onSubmit={e => { e.preventDefault(); if (newCity.trim()) { setCities(v => [...v, newCity.trim()]); setNewCity(''); notify('City added.'); } }}>
            <input value={newCity} onChange={e => setNewCity(e.target.value)} placeholder="Add a city..." />
            <button className="btn-primary"><Plus size={15} /> Add</button>
          </form>
          {cities.map(c => <div className="master-item" key={c}>{c}<button className="icon-button" onClick={() => setCities(v => v.filter(x => x !== c))}><Trash2 size={15} /></button></div>)}
        </section>

        <section className="panel master-panel">
          <div className="panel-heading"><div><h3><Stethoscope size={17} /> Specializations</h3><p>Medical disciplines in the directory</p></div><Badge tone="blue">{specialties.length - 1}</Badge></div>
          <form className="master-add" onSubmit={e => { e.preventDefault(); if (newSpec.trim()) { setSpecialties(v => [...v, newSpec.trim()]); setNewSpec(''); notify('Specialization added.'); } }}>
            <input value={newSpec} onChange={e => setNewSpec(e.target.value)} placeholder="Add specialization..." />
            <button className="btn-primary"><Plus size={15} /> Add</button>
          </form>
          {specialties.slice(1).map(s => <div className="master-item" key={s}>{s}<Badge tone="green">Active</Badge></div>)}
        </section>

        <section className="panel master-panel">
          <div className="panel-heading"><div><h3><Hospital size={17} /> Hospitals</h3><p>Registered healthcare facilities</p></div><Badge tone="blue">{hospitals.length}</Badge></div>
          <form className="master-add" onSubmit={e => { e.preventDefault(); if (newHosp.trim()) { setHospitals(v => [...v, newHosp.trim()]); setNewHosp(''); notify('Hospital added.'); } }}>
            <input value={newHosp} onChange={e => setNewHosp(e.target.value)} placeholder="Add hospital..." />
            <button className="btn-primary"><Plus size={15} /> Add</button>
          </form>
          {hospitals.map(s => <div className="master-item" key={s}>{s}<Badge tone="green">Active</Badge></div>)}
        </section>
      </div>
    </>
  );
}

function Profile({ user, role, onSave, onLogout }) {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || '');
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp || '');

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
    setCity(user?.city || '');
    setWhatsapp(user?.whatsapp || '');
  }, [user]);

  return (
    <>
      <PageHeading eyebrow="ACCOUNT PREFERENCES" title={role === 'Patient' ? 'My profile' : 'Account settings'} description="Manage your personal information and account preferences." />
      <section className="panel profile-panel">
        <div className="profile-cover" />
        <div className="profile-body">
          <Avatar initials={getInitials(name)} size="xl" />
          <div>
            <h2>{name}</h2>
            <p>{role} account · Member since {user?.joined || 'November 2026'}</p>
          </div>
          <button className="btn-danger" onClick={onLogout}><LogOut size={14} /> Sign out</button>
        </div>
        <div className="profile-fields">
          <label>Full name<input value={name} onChange={e => setName(e.target.value)} /></label>
          <label>Email address<input value={email} onChange={e => setEmail(e.target.value)} /></label>
          <label>Phone number<input value={phone} onChange={e => setPhone(e.target.value)} /></label>
          <label>City<input value={city} onChange={e => setCity(e.target.value)} /></label>
          <label>WhatsApp number<input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="+92 300 1234567" /></label>
          <label>CNIC number<input value={user?.cnic ? formatCnic(user.cnic) : 'Not provided'} disabled /></label>
        </div>
        <div className="profile-save">
          <button className="btn-primary" onClick={() => onSave({ name, email, phone, city, whatsapp })}>Save changes</button>
        </div>
      </section>
    </>
  );
}

const CONSULT_MODES = [
  { id: 'Chat', label: 'Chat', icon: MessageCircle },
  { id: 'Video', label: 'Video call', icon: Video },
  { id: 'WhatsApp', label: 'WhatsApp checkup', icon: Smartphone }
];

const consultTone = (status) => status === 'Active' ? 'green' : status === 'Requested' ? 'amber' : status === 'Cancelled' ? 'red' : 'gray';

function NewConsultation({ doctors, defaultDoctor, onSubmit, onClose }) {
  const [doctorId, setDoctorId] = useState(String(defaultDoctor?.id ?? doctors[0]?.id ?? ''));
  const [mode, setMode] = useState('Chat');
  const [time, setTime] = useState('As soon as possible');
  const [symptoms, setSymptoms] = useState('');
  const doctor = doctors.find(d => String(d.id) === doctorId);

  const submit = (e) => {
    e.preventDefault();
    if (!doctor || !symptoms.trim()) return;
    onSubmit({ doctorId, mode, time, symptoms: symptoms.trim() });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div><span className="eyebrow">ONLINE CONSULTATION</span><h2>Request an online checkup</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button>
        </div>
        <form className="booking-form" onSubmit={submit}>
          <label>Doctor
            <select value={doctorId} onChange={e => setDoctorId(e.target.value)}>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name} · {d.specialty}</option>)}
            </select>
          </label>

          <div>
            <span className="field-label">How would you like your checkup?</span>
            <div className="mode-pills">
              {CONSULT_MODES.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" className={`mode-pill ${mode === id ? 'active' : ''}`} onClick={() => setMode(id)}>
                  <Icon size={14} />{label}
                </button>
              ))}
            </div>
          </div>

          <label>Preferred time
            <select value={time} onChange={e => setTime(e.target.value)}>
              <option>As soon as possible</option><option>Today evening</option><option>Tomorrow morning</option><option>Tomorrow evening</option>
            </select>
          </label>

          <label>What would you like to discuss?
            <textarea rows="3" required value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Describe your symptoms or the reason for your checkup..." />
          </label>

          {mode === 'WhatsApp' && (
            <div className="modal-note whatsapp-note">
              <Smartphone size={16} />
              <span>WhatsApp will open with a ready message to {doctor?.name || 'the doctor'}. Do not send your CNIC or passwords over WhatsApp. For emergencies, contact local emergency services instead.</span>
            </div>
          )}
          <div className="modal-note"><ShieldCheck size={16} /> Your request and symptoms are shared only with the doctor you choose.</div>
          <button className="btn-primary full" type="submit">Send request <ArrowRight size={16} /></button>
        </form>
      </div>
    </div>
  );
}

function Consultation({ role, currentUser, doctors, accounts, consultations, activeId, setActiveId, send, setStatus, onNew, onStartVideo, onWhatsApp }) {
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const isPatient = role === 'Patient';
  const active = consultations.find(c => c.id === activeId) || consultations[0];

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }); }, [active?.id, active?.messages.length]);

  const heading = (
    <PageHeading
      eyebrow="CARE WITHOUT DISTANCE"
      title="Online consultation"
      description={isPatient ? 'Chat, video call, or message your doctor on WhatsApp for an online checkup.' : 'Review consultation requests and continue conversations with your patients.'}
      action={isPatient ? <button className="btn-primary" onClick={onNew}><ClipboardPlus size={16} /> New consultation</button> : null}
    />
  );

  if (!active) {
    return (
      <>
        {heading}
        <div className="empty-state">
          <MessageCircle size={28} />
          <h3>No consultations yet</h3>
          <p>{isPatient ? 'Request an online checkup with a doctor by chat, video, or WhatsApp.' : 'New consultation requests from patients will appear here.'}</p>
          {isPatient && <button className="btn-primary" onClick={onNew}><ClipboardPlus size={16} /> Request a consultation</button>}
        </div>
      </>
    );
  }

  const doctor = doctors.find(d => String(d.id) === String(active.doctorId));
  const patientAcc = accounts.find(a => a.id === active.patientId);
  const person = isPatient
    ? { name: active.doctorName, sub: `${active.specialty}${doctor ? ` · ${doctor.hospital}` : ''}`, initials: doctor?.initials || getInitials(active.doctorName), color: doctor?.color || 'mint', phone: doctor?.whatsapp }
    : { name: active.patientName, sub: 'Patient', initials: getInitials(active.patientName), color: 'blue', phone: patientAcc?.whatsapp || patientAcc?.phone };
  const mineFrom = isPatient ? 'patient' : 'doctor';
  const canChat = active.status === 'Requested' || active.status === 'Active';

  const whatsappText = isPatient
    ? `Hello ${active.doctorName}, this is ${active.patientName} from MedConnect about my online checkup. Reason: ${active.symptoms}`
    : `Hello ${active.patientName}, this is ${currentUser.name} from MedConnect about your online consultation.`;

  const submit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || !canChat) return;
    send(active.id, text);
    setInput('');
  };

  return (
    <>
      {heading}
      <div className="consult-layout three">
        <aside className="panel consult-list">
          <h3>{isPatient ? 'My consultations' : 'Consultations'} <span className="count-pill">{consultations.length}</span></h3>
          {consultations.map(c => (
            <button key={c.id} type="button" className={`consult-item ${c.id === active.id ? 'active' : ''}`} onClick={() => setActiveId(c.id)}>
              <Avatar initials={getInitials(isPatient ? c.doctorName : c.patientName)} color={isPatient ? 'mint' : 'blue'} size="sm" />
              <span>
                <b>{isPatient ? c.doctorName : c.patientName}</b>
                <small>{c.mode} · {c.date}</small>
                <Badge tone={consultTone(c.status)} dot>{c.status}</Badge>
              </span>
            </button>
          ))}
        </aside>

        <section className="panel consult-chat">
          <div className="consult-person">
            <Avatar initials={person.initials} color={person.color} />
            <div><b>{person.name} {isPatient && <Badge tone="green">Verified</Badge>}</b><span>{person.sub}</span><small><i /> {active.mode} consultation · {active.status}</small></div>
            <div className="consult-actions">
              <button className="btn-primary" onClick={() => onStartVideo({ name: person.name, initials: person.initials, color: person.color })}><Video size={15} /> Video call</button>
              <button className="btn-whatsapp" onClick={() => onWhatsApp(person.phone, whatsappText)}><MessageCircle size={15} /> WhatsApp</button>
            </div>
          </div>
          <div className="consult-date">{active.date.toUpperCase()}</div>
          <div className="consult-messages">
            {active.messages.map((m, i) => (
              <div className={`consult-message ${m.from === mineFrom ? 'mine' : ''}`} key={i}>
                <div>{m.text}</div>
                <small>{m.time}</small>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form className="consult-compose" onSubmit={submit}>
            <button type="button" className="icon-button" title="Attachments need the backend" disabled><Paperclip size={18} /></button>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder={canChat ? 'Write your message...' : `This consultation is ${active.status.toLowerCase()}`} disabled={!canChat} />
            <button className="send-round" type="submit" disabled={!canChat || !input.trim()}><Send size={17} /></button>
          </form>
        </section>

        <aside className="consult-details panel">
          <h3>Consultation details</h3>
          <div className="consult-detail-row"><Calendar size={16} /><span><small>Requested</small><b>{active.date}</b></span></div>
          <div className="consult-detail-row"><Clock size={16} /><span><small>Preferred time</small><b>{active.time}</b></span></div>
          <div className="consult-detail-row"><Video size={16} /><span><small>Type</small><b>{active.mode === 'WhatsApp' ? 'WhatsApp checkup' : `${active.mode} consultation`}</b></span></div>
          <div className="consult-detail-row"><ClipboardList size={16} /><span><small>Reason</small><b>{active.symptoms}</b></span></div>
          <div className="consult-safe"><LockKeyhole size={16} /><span>Chat and video stay inside MedConnect. WhatsApp messages leave the app, so keep them brief and avoid ID numbers.</span></div>

          <div className="consult-status-actions">
            {!isPatient && active.status === 'Requested' && (
              <>
                <button className="btn-primary" onClick={() => setStatus(active.id, 'Active')}><Check size={14} /> Accept request</button>
                <button className="btn-danger" onClick={() => setStatus(active.id, 'Cancelled')}>Decline</button>
              </>
            )}
            {!isPatient && active.status === 'Active' && <button className="btn-outline" onClick={() => setStatus(active.id, 'Completed')}>Mark as completed</button>}
            {isPatient && active.status === 'Requested' && <button className="btn-danger" onClick={() => setStatus(active.id, 'Cancelled')}>Cancel request</button>}
            {isPatient && active.status === 'Active' && <button className="btn-outline" onClick={() => setStatus(active.id, 'Completed')}>End consultation</button>}
          </div>
        </aside>
      </div>
    </>
  );
}

function PatientData({ role, currentUser, accounts, folders, records, appointments, consultations, notify, onWhatsApp }) {
  const isSelf = role === 'Patient';
  const isAdmin = role === 'Administrator';
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState(null);

  const patients = useMemo(
    () => isSelf ? accounts.filter(a => a.id === currentUser.id) : accounts.filter(a => a.role === 'Patient'),
    [accounts, isSelf, currentUser.id]
  );

  const dataFor = (p) => ({
    records: records.filter(r => (r.patientId || 'u1') === p.id),
    appointments: appointments.filter(a => (a.patientId || 'u1') === p.id),
    consultations: consultations.filter(c => c.patientId === p.id)
  });

  const shown = patients.filter(p => {
    const term = q.trim().toLowerCase();
    if (!term) return true;
    const digits = cnicDigits(term);
    return `${p.name} ${p.email} ${p.city} ${p.phone}`.toLowerCase().includes(term) || (isAdmin && digits.length >= 4 && cnicDigits(p.cnic).includes(digits));
  });

  const totals = patients.reduce((t, p) => {
    const d = dataFor(p);
    return { records: t.records + d.records.length, consultations: t.consultations + d.consultations.length, pending: t.pending + d.consultations.filter(c => c.status === 'Requested').length };
  }, { records: 0, consultations: 0, pending: 0 });

  const opened = patients.find(p => p.id === openId);

  if (isSelf) {
    const me = patients[0] || currentUser;
    return (
      <>
        <PageHeading eyebrow="ALL YOUR INFORMATION IN ONE PLACE" title="My health data" description="Your profile, medical records, appointments, and consultations together." />
        <PatientFile patient={me} data={dataFor(me)} role={role} isSelf notify={notify} onWhatsApp={onWhatsApp} />
      </>
    );
  }

  // Doctors must enter the patient's CNIC before viewing any patient record
  if (role === 'Doctor') {
    return (
      <>
        <PageHeading
          eyebrow="CLINICAL WORKSPACE"
          title="Patient data"
          description="For patient privacy, enter the patient's 13-digit CNIC to unlock their profile, folders, and previous doctor reports."
        />
        <CnicLookup accounts={accounts} folders={folders} records={records} notify={notify} />
      </>
    );
  }

  return (
    <>
      <PageHeading
        eyebrow="ADMINISTRATION"
        title="Patient data"
        description="All registered patients and their records, appointments, and consultations in one place."
      />
      <div className="stats-grid compact-stats">
        <Stat label="Registered patients" value={patients.length} icon={Users} />
        <Stat label="Medical records" value={totals.records} icon={FileText} tone="blue" />
        <Stat label="Consultations" value={totals.consultations} icon={MessageCircle} tone="purple" />
        <Stat label="Pending requests" value={totals.pending} icon={Clock} tone="peach" />
      </div>
      <div className="record-notice">
        <ShieldCheck size={18} />
        <div>
          <b>Sensitive personal data</b>
          <span>CNIC numbers are masked in lists and can be revealed inside a patient file. In production, the backend must check patient consent and log every access.</span>
        </div>
      </div>
      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>Patients <span className="count-pill">{shown.length}</span></h3><p>Select a patient to open their complete file</p></div>
          <div className="directory-search compact"><Search size={15} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, email, city, CNIC..." /></div>
        </div>
        <div className="table-scroll">
          <table>
            <thead><tr><th>PATIENT</th><th>CNIC</th><th>PHONE</th><th>CITY</th><th>RECORDS</th><th>VISITS</th><th>CONSULTS</th><th>FILE</th></tr></thead>
            <tbody>
              {shown.map(p => {
                const d = dataFor(p);
                return (
                  <tr key={p.id}>
                    <td><div className="table-person"><Avatar initials={getInitials(p.name)} size="sm" /><span><b>{p.name}</b><small>{p.email}</small></span></div></td>
                    <td>{maskCnic(p.cnic)}</td>
                    <td>{p.phone || '—'}</td>
                    <td>{p.city || '—'}</td>
                    <td>{d.records.length}</td>
                    <td>{d.appointments.length}</td>
                    <td>{d.consultations.length}</td>
                    <td><button className="table-action" onClick={() => setOpenId(p.id)}>Open file <ChevronRight size={14} /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {shown.length === 0 && <div className="empty-state"><Search size={26} /><h3>No patients found</h3><p>Try a different search term.</p></div>}
      </section>

      {opened && (
        <div className="modal-backdrop" onClick={() => setOpenId(null)}>
          <div className="modal wide" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div><span className="eyebrow">PATIENT FILE</span><h2>{opened.name}</h2></div>
              <button className="icon-button" onClick={() => setOpenId(null)} aria-label="Close"><X size={19} /></button>
            </div>
            <PatientFile patient={opened} data={dataFor(opened)} role={role} isSelf={false} notify={notify} onWhatsApp={onWhatsApp} embedded />
          </div>
        </div>
      )}
    </>
  );
}

function PatientFile({ patient, data, role, isSelf, notify, onWhatsApp, embedded = false }) {
  const [showCnic, setShowCnic] = useState(false);
  const canReveal = isSelf || role === 'Administrator';
  const cnicText = canReveal && showCnic ? (patient.cnic ? formatCnic(patient.cnic) : 'Not provided') : maskCnic(patient.cnic);

  const exportData = () => {
    // Passwords are never exported. CNIC is included only if this viewer may see it.
    const { password, ...profile } = patient;
    const payload = { profile: { ...profile, cnic: canReveal ? profile.cnic : maskCnic(profile.cnic) }, ...data };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patient-${patient.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Patient data exported as JSON.');
  };

  const fields = [
    ['Full name', patient.name, User],
    ['Email', patient.email, Mail],
    ['Phone', patient.phone || 'Not provided', Phone],
    ['WhatsApp', patient.whatsapp || patient.phone || 'Not provided', Smartphone],
    ['City', patient.city || 'Not provided', MapPin],
    ['Member since', patient.joined || '—', Calendar]
  ];

  return (
    <div className={`patient-file ${embedded ? 'embedded' : ''}`}>
      <section className={embedded ? 'pf-block' : 'panel pf-block'}>
        <div className="pf-top">
          <Avatar initials={getInitials(patient.name)} size="lg" />
          <div className="pf-who"><b>{patient.name}</b><span>Patient · <Badge tone={patient.status === 'Suspended' ? 'red' : 'green'} dot>{patient.status || 'Active'}</Badge></span></div>
          <div className="pf-actions">
            {!isSelf && <button className="btn-whatsapp" onClick={() => onWhatsApp(patient.whatsapp || patient.phone, `Hello ${patient.name}, this is MedConnect regarding your health file.`)}><MessageCircle size={14} /> WhatsApp</button>}
            <button className="btn-outline" onClick={exportData}><ArrowDownToLine size={14} /> Download data</button>
          </div>
        </div>
        <div className="pf-grid">
          <div className="pf-field">
            <IdCard size={15} />
            <span><small>CNIC</small><b>{cnicText}</b></span>
            {canReveal && patient.cnic && (
              <button type="button" className="icon-button" onClick={() => setShowCnic(v => !v)} aria-label={showCnic ? 'Hide CNIC' : 'Show CNIC'}>
                {showCnic ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            )}
          </div>
          {fields.map(([label, value, Icon]) => (
            <div className="pf-field" key={label}><Icon size={15} /><span><small>{label}</small><b>{value}</b></span></div>
          ))}
        </div>
      </section>

      <section className={embedded ? 'pf-block' : 'panel pf-block'}>
        <h3><FileText size={15} /> Medical records <span className="count-pill">{data.records.length}</span></h3>
        {data.records.length === 0 && <p className="pf-empty">No medical records uploaded yet.</p>}
        {data.records.map(r => (
          <div className="pf-row" key={r.id}>
            <div className={`file-icon ${r.color}`}><FileText size={16} /></div>
            <span><b>{r.title}</b><small>{r.category} · {r.date}</small></span>
            <em>{r.type} · {r.size}</em>
          </div>
        ))}
      </section>

      <section className={embedded ? 'pf-block' : 'panel pf-block'}>
        <h3><CalendarDays size={15} /> Appointments <span className="count-pill">{data.appointments.length}</span></h3>
        {data.appointments.length === 0 && <p className="pf-empty">No appointments yet.</p>}
        {data.appointments.map(a => (
          <div className="pf-row" key={a.id}>
            <Avatar initials={a.initials} color={a.color} size="sm" />
            <span><b>{a.doctor}</b><small>{a.type} · {a.date}, {a.time}</small></span>
            <Badge tone={a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Cancelled' ? 'red' : 'amber'} dot>{a.status}</Badge>
          </div>
        ))}
      </section>

      <section className={embedded ? 'pf-block' : 'panel pf-block'}>
        <h3><MessageCircle size={15} /> Online consultations <span className="count-pill">{data.consultations.length}</span></h3>
        {data.consultations.length === 0 && <p className="pf-empty">No online consultations yet.</p>}
        {data.consultations.map(c => (
          <div className="pf-row" key={c.id}>
            <Avatar initials={getInitials(c.doctorName)} color="mint" size="sm" />
            <span><b>{c.doctorName}</b><small>{c.mode} · {c.date} · {c.symptoms}</small></span>
            <Badge tone={consultTone(c.status)} dot>{c.status}</Badge>
          </div>
        ))}
      </section>
    </div>
  );
}
