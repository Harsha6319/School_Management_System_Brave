// ==========================================================================
// DBMS MODULE - LOCALSTORAGE DATABASE ENGINE FOR SRI SAI VIDYANIKETAN
// ==========================================================================

const ALL_CLASSES = [
    "Play School", "Nursery", "LKG", "UKG", 
    "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
    "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"
];

// Initialize and pre-load database if empty
function initDBMS() {
    if (!localStorage.getItem("students")) {
        const sampleStudents = [];
        const boys = ["Aarav", "Vihaan", "Advik", "Kabir", "Arjun", "Reyansh"];
        const girls = ["Ananya", "Diya", "Isha", "Riya", "Kavya", "Tara"];
        const surnames = ["Sharma", "Verma", "Gupta", "Singh", "Kumar", "Reddy"];
        let idCounter = 1001;

        ALL_CLASSES.forEach((cName) => {
            for (let i = 1; i <= 2; i++) {
                const isBoy = Math.random() > 0.5;
                const name = `${isBoy ? boys[Math.floor(Math.random()*boys.length)] : girls[Math.floor(Math.random()*girls.length)]} ${surnames[Math.floor(Math.random()*surnames.length)]}`;
                const fName = `${boys[Math.floor(Math.random()*boys.length)]} ${surnames[Math.floor(Math.random()*surnames.length)]}`;
                const mName = `${girls[Math.floor(Math.random()*girls.length)]} ${surnames[Math.floor(Math.random()*surnames.length)]}`;
                
                sampleStudents.push({
                    id: idCounter,
                    admission_no: `ADM${idCounter}`,
                    name: name,
                    father_name: fName,
                    mother_name: mName,
                    dob: "2015-05-12",
                    gender: isBoy ? "Male" : "Female",
                    class_name: cName,
                    section: i === 1 ? "A" : "B",
                    phone: `98765${idCounter}`,
                    address: "Hyderabad, Telangana",
                    pending_fee: Math.random() > 0.5 ? 0 : 1500,
                    attendance_pct: 95.0
                });
                idCounter++;
            }
        });
        localStorage.setItem("students", JSON.stringify(sampleStudents));
    }
}

// Database CRUD Functions
const DBMS = {
    getStudents: () => JSON.parse(localStorage.getItem("students")) || [],
    saveStudents: (students) => localStorage.setItem("students", JSON.stringify(students)),
    
    addStudent: (newStudent) => {
        const students = DBMS.getStudents();
        students.unshift({ ...newStudent, id: Date.now(), attendance_pct: 100.0 });
        DBMS.saveStudents(students);
    },

    deleteStudent: (id) => {
        const students = DBMS.getStudents().filter(s => s.id !== id);
        DBMS.saveStudents(students);
    },

    markAttendance: (id, status) => {
        const students = DBMS.getStudents().map(s => {
            if (s.id === id) {
                s.today_attendance = status;
            }
            return s;
        });
        DBMS.saveStudents(students);
    },

    payFee: (id, amount) => {
        const students = DBMS.getStudents().map(s => {
            if (s.id === id) {
                s.pending_fee = Math.max(0, s.pending_fee - amount);
            }
            return s;
        });
        DBMS.saveStudents(students);
    }
};

initDBMS();
