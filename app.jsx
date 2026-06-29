// ==========================================================================
// PURE REACT.JS APPLICATION - SRI SAI VIDYANIKETAN
// ==========================================================================

const { useState, useEffect } = React;

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [currentTab, setCurrentTab] = useState('dashboard');
    const [darkMode, setDarkMode] = useState(false);
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedClass, setSelectedClass] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);

    // Load students from DBMS on mount
    useEffect(() => {
        setStudents(DBMS.getStudents());
    }, []);

    // Toggle Dark Mode
    useEffect(() => {
        if (darkMode) document.documentElement.setAttribute('data-theme', 'dark');
        else document.documentElement.removeAttribute('data-theme');
    }, [darkMode]);

    const refreshData = () => setStudents(DBMS.getStudents());

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this student record?")) {
            DBMS.deleteStudent(id);
            refreshData();
        }
    };

    const handleMarkAttendance = (id, status) => {
        DBMS.markAttendance(id, status);
        refreshData();
    };

    const handleAddStudent = (e) => {
        e.preventDefault();
        const form = e.target;
        const newStudent = {
            admission_no: form.admission_no.value.trim(),
            name: form.name.value.trim(),
            father_name: form.father_name.value.trim(),
            mother_name: form.mother_name.value.trim(),
            dob: form.dob.value,
            gender: form.gender.value,
            class_name: form.class_name.value,
            section: form.section.value,
            phone: form.phone.value.trim(),
            address: form.address.value.trim(),
            pending_fee: parseFloat(form.pending_fee.value || 0)
        };
        DBMS.addStudent(newStudent);
        refreshData();
        setShowAddModal(false);
    };

    const handlePayFee = (id, amount) => {
        DBMS.payFee(id, amount);
        refreshData();
        alert("Fee payment recorded successfully!");
    };

    const filteredStudents = students.filter(s => 
        (selectedClass === '' || s.class_name === selectedClass) &&
        (s.name.toLowerCase().includes(search.toLowerCase()) || s.admission_no.toLowerCase().includes(search.toLowerCase()))
    );

    if (!isLoggedIn) {
        return (
            <div className="login-box">
                <div className="logo-icon" style={{margin:'0 auto 16px'}}><i className="ri-graduation-cap-fill"></i></div>
                <h2>Sri Sai Vidyaniketan</h2>
                <p style={{color:'var(--text-muted)', marginBottom:'24px'}}>Teacher Portal Login (Pure React)</p>
                <form onSubmit={(e) => {e.preventDefault(); setIsLoggedIn(true);}}>
                    <input className="form-control" style={{width:'100%', marginBottom:'16px'}} placeholder="Username" defaultValue="teacher" required />
                    <input className="form-control" type="password" style={{width:'100%', marginBottom:'24px'}} placeholder="Password" defaultValue="teacher123" required />
                    <button className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>Login to Portal</button>
                </form>
            </div>
        );
    }

    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="logo-icon"><i className="ri-graduation-cap-fill"></i></div>
                    <div className="brand-text">
                        <h2>Sri Sai Vidyaniketan</h2>
                        <span>React Portal</span>
                    </div>
                </div>
                <nav className="nav-menu">
                    <div className={`nav-item ${currentTab === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentTab('dashboard')}>
                        <i className="ri-dashboard-3-line"></i> Dashboard
                    </div>
                    <div className={`nav-item ${currentTab === 'students' ? 'active' : ''}`} onClick={() => setCurrentTab('students')}>
                        <i className="ri-user-group-line"></i> Students Directory
                    </div>
                    <div className={`nav-item ${currentTab === 'attendance' ? 'active' : ''}`} onClick={() => setCurrentTab('attendance')}>
                        <i className="ri-calendar-check-line"></i> Attendance Sheet
                    </div>
                    <div className={`nav-item ${currentTab === 'fees' ? 'active' : ''}`} onClick={() => setCurrentTab('fees')}>
                        <i className="ri-wallet-3-line"></i> Fee Management
                    </div>
                    <div className={`nav-item ${currentTab === 'reports' ? 'active' : ''}`} onClick={() => setCurrentTab('reports')}>
                        <i className="ri-bar-chart-box-line"></i> Reports & Stats
                    </div>
                </nav>
                <div style={{padding:'20px'}}>
                    <button className="btn btn-danger" style={{width:'100%', justifyContent:'center'}} onClick={() => setIsLoggedIn(false)}><i className="ri-logout-box-r-line"></i> Logout</button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="main-wrapper">
                <header className="topbar">
                    <h2>{currentTab.toUpperCase()}</h2>
                    <div className="topbar-actions">
                        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
                            <i className={darkMode ? "ri-sun-line" : "ri-moon-line"}></i>
                        </button>
                        <span style={{fontWeight:'bold'}}>Principal Sharma</span>
                    </div>
                </header>

                <main className="content-area">
                    {currentTab === 'dashboard' && (
                        <div>
                            <div className="grid-4">
                                <div className="stat-card">
                                    <div className="stat-icon" style={{background:'rgba(59,130,246,0.15)', color:'#3b82f6'}}><i className="ri-team-line"></i></div>
                                    <div><h3>{students.length}</h3><p>Total Registered Students</p></div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon" style={{background:'rgba(16,185,129,0.15)', color:'#10b981'}}><i className="ri-building-line"></i></div>
                                    <div><h3>{ALL_CLASSES.length}</h3><p>Classes (Play - 10th)</p></div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-icon" style={{background:'rgba(239,68,68,0.15)', color:'#ef4444'}}><i className="ri-money-dollar-circle-line"></i></div>
                                    <div><h3>₹{students.reduce((acc, s) => acc + (s.pending_fee || 0), 0)}</h3><p>Total Pending Dues</p></div>
                                </div>
                            </div>
                            <div className="panel">
                                <div className="panel-header"><h3>React.js Dashboard Overview</h3></div>
                                <p>Welcome to Sri Sai Vidyaniketan School Portal built strictly in React.js and browser LocalStorage DBMS.</p>
                            </div>
                        </div>
                    )}

                    {currentTab === 'students' && (
                        <div className="panel">
                            <div className="panel-header">
                                <div style={{display:'flex', gap:'12px', flex:1}}>
                                    <input className="form-control" placeholder="Search by name or adm no..." value={search} onChange={e => setSearch(e.target.value)} style={{flex:1}} />
                                    <select className="form-control" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                                        <option value="">All Classes</option>
                                        {ALL_CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <button className="btn btn-primary" style={{marginLeft:'16px'}} onClick={() => setShowAddModal(true)}><i className="ri-user-add-line"></i> Add Student</button>
                            </div>
                            <div className="table-responsive">
                                <table className="table">
                                    <thead>
                                        <tr><th>Adm No</th><th>Student Name</th><th>Class</th><th>Phone</th><th>Fee Status</th><th>Actions</th></tr>
                                    </thead>
                                    <tbody>
                                        {filteredStudents.map(s => (
                                            <tr key={s.id}>
                                                <td><strong>{s.admission_no}</strong></td>
                                                <td>{s.name}</td>
                                                <td><span className="badge badge-info">{s.class_name} ({s.section})</span></td>
                                                <td>{s.phone}</td>
                                                <td>{s.pending_fee > 0 ? <span className="badge badge-warning">₹{s.pending_fee} Due</span> : <span className="badge badge-success">Cleared</span>}</td>
                                                <td>
                                                    <button className="btn btn-danger" style={{padding:'6px 10px'}} onClick={() => handleDelete(s.id)}><i className="ri-delete-bin-line"></i> Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {currentTab === 'attendance' && (
                        <div className="panel">
                            <div className="panel-header"><h3>Daily Attendance Roll-call Sheet (React Component)</h3></div>
                            <div className="table-responsive">
                                <table className="table">
                                    <thead><tr><th>Student Name</th><th>Class</th><th>Attendance Radio Action</th></tr></thead>
                                    <tbody>
                                        {students.map(s => (
                                            <tr key={s.id}>
                                                <td><strong>{s.name}</strong></td>
                                                <td>{s.class_name} ({s.section})</td>
                                                <td>
                                                    <button 
                                                        className={`btn ${s.today_attendance === 'present' ? 'btn-primary' : 'btn-secondary'}`} 
                                                        style={{marginRight:'8px', opacity: s.today_attendance === 'absent' ? 0.5 : 1}}
                                                        onClick={() => handleMarkAttendance(s.id, 'present')}
                                                    >
                                                        Present
                                                    </button>
                                                    <button 
                                                        className={`btn ${s.today_attendance === 'absent' ? 'btn-danger' : 'btn-secondary'}`}
                                                        style={{opacity: s.today_attendance === 'present' ? 0.5 : 1}}
                                                        onClick={() => handleMarkAttendance(s.id, 'absent')}
                                                    >
                                                        Absent
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {currentTab === 'fees' && (
                        <div className="panel">
                            <div className="panel-header"><h3>Fee Collection Directory</h3></div>
                            <div className="table-responsive">
                                <table className="table">
                                    <thead><tr><th>Student Name</th><th>Class</th><th>Pending Amount</th><th>Collect Fee Action</th></tr></thead>
                                    <tbody>
                                        {students.filter(s => s.pending_fee > 0).map(s => (
                                            <tr key={s.id}>
                                                <td><strong>{s.name}</strong></td>
                                                <td>{s.class_name}</td>
                                                <td style={{color:'var(--danger)', fontWeight:'bold'}}>₹{s.pending_fee}</td>
                                                <td>
                                                    <button className="btn btn-primary" onClick={() => handlePayFee(s.id, s.pending_fee)}>Clear Dues</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {currentTab === 'reports' && (
                        <div className="panel">
                            <div className="panel-header"><h3>School Statistics & Defaulters Report</h3></div>
                            <p style={{marginBottom:'15px'}}>Total Pending Revenue Dues: <strong style={{color:'var(--danger)'}}>₹{students.reduce((acc, s) => acc + (s.pending_fee || 0), 0)}</strong></p>
                        </div>
                    )}
                </main>
            </div>

            {/* Add Student Modal */}
            {showAddModal && (
                <div className="modal-overlay">
                    <div className="modal-body">
                        <h3><i className="ri-user-add-line"></i> Add New Student (React Form)</h3>
                        <form onSubmit={handleAddStudent} style={{marginTop:'20px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px'}}>
                            <input className="form-control" name="admission_no" placeholder="Adm No (e.g. ADM2001)" required />
                            <input className="form-control" name="name" placeholder="Full Name" required />
                            <input className="form-control" name="father_name" placeholder="Father's Name" required />
                            <input className="form-control" name="mother_name" placeholder="Mother's Name" required />
                            <input className="form-control" type="date" name="dob" defaultValue="2016-01-01" required />
                            <select className="form-control" name="gender"><option value="Male">Male</option><option value="Female">Female</option></select>
                            <select className="form-control" name="class_name">
                                {ALL_CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <select className="form-control" name="section"><option value="A">Section A</option><option value="B">Section B</option></select>
                            <input className="form-control" name="phone" placeholder="Phone Number" required />
                            <input className="form-control" type="number" name="pending_fee" placeholder="Pending Fee (₹)" defaultValue="0" />
                            <textarea className="form-control" name="address" placeholder="Address" style={{gridColumn:'span 2'}} defaultValue="Hyderabad, TS" required></textarea>
                            <div style={{gridColumn:'span 2', display:'flex', gap:'10px', justifyContent:'flex-end', marginTop:'10px'}}>
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save Student</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
