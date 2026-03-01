let students = [
    { id: 1, name: "Nguyễn Văn An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Trần Thị Bích", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Lê Hoàng Cường", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Phạm Thị Dung", age: 19, gpa: 6.8, status: "active" }
];

let running = true;

const createStudent = () => {
    let id = +prompt("Nhập ID:");
    let duplicate = students.some((student) => {
        let checkId = student.id === id;
        return checkId;
    });

    if (duplicate) {
        alert("ID đã tồn tại !!!");
        return;
    }

    let name = prompt("Nhập tên:");
    let age = +prompt("Nhập tuổi:");
    let gpa = +prompt("Nhập GPA:");
    let status = prompt("active/inactive");

    let newStudent = { id, name, age, gpa, status };
    students.push(newStudent);
    alert("Thêm sinh viên mới thành công !!!");
};

const readAllStudents = () => {
    let result = "";
    students.forEach((student) => {
        result += `ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}\n`;
    });

    alert(result);
};

const filterScholarship = () => {
    let result = students.filter(student => student.gpa > 8);
    let scholarship = "Sinh viên đạt học bổng: ";
    result.forEach((student) => {
        scholarship += `${student.name} | GPA: ${student.gpa}\n`;
    });

    alert(scholarship);
};

const updateProfile = () => {
    let id = +prompt("Nhập ID cần sửa:");
    let find = false;

    students = students.map((student) => {
        if (student.id === id) {
            find = true;
            let newName = prompt("Nhập tên mới:");
            let newGpa = +prompt("Nhập GPA mới:");
            return { ...student, name: newName, gpa: newGpa };
        }
        return student;
    });
    if (find) {
        alert("Cập nhật thành công");
    } else {
        alert("Không tìm thấy ID");
    }
};

const deleteRecord = () => {

};

const complianceVerify = () => {
    let under18 = students.some(student => student.age < 18);
    let allActive = students.every(student => student.status === "active");

    alert(`
        Có người dưới 18 tuổi: ${under18}
        Tất cả có hoạt động: ${allActive}
    `);
};

const academicStats = () => {
    if (students.length === 0) {
        alert("Danh sách rỗng !!!");
        return;
    }
    let totalStudent = students.length;

    let totalGpa = students.reduce((sum, student) => {
        let newSum = sum + student.gpa;
        return newSum;
    }, 0);

    let averageGpa = totalGpa / totalStudent;

    let maxScore = students.reduce((max, student) => {
        if (student.gpa > max.gpa) {
            return student;
        } else {
            return max;
        }
    }, students[0]);

    let minScore = students.reduce((min, student) => {
        if (student.gpa < min.gpa) {
            return student;
        } else {
            return min;
        }
    }, students[0]);

    alert(`
        Số lượng học sinh: ${totalStudent}
        Tổng GPA: ${totalGpa.toFixed(2)}
        GPA trung bình: ${averageGpa.toFixed(2)}
        GPA cao nhất: ${maxScore.name} (${maxScore.gpa})
        GPA thấp nhất: ${minScore.name} (${minScore.gpa})
        `);
};

const dataNormalization = () => {
    let nameNormalization = students.map((student) => {
        return{
            id: student.id,
            name: student.name.toUpperCase(),
            age: student.age,
            gpa: student.gpa,
            status: student.status
            };
    });

    let result = "---DANH SÁCH SINH VIÊN SAU KHI TÊN ĐƯỢC CHUẨN HÓA---";
    nameNormalization.forEach((student) => {
        result += `
        ID: ${student.id} | Tên: ${student.name} | Tuổi: ${student.age} | GPA: ${student.gpa} | Trạng thái: ${student.status}`
    });
    alert(result);
};

while (running) {
    let choice = +prompt(`
        1. Tạo sinh viên mới
        2. Hiển thị toàn bộ sinh viên
        3. Sinh  viên nhận học bổng
        4. Cập nhật sinh viên
        5. Trừ khử sinh viên
        6. Kiểm tra tuổi và trạng thái sinh viên
        7. GPA trung bình
        8. Họ và tên IN HOA
        
        Bạn tới số rồi !!!`
    );

    switch (choice) {
        case 1:
            createStudent(students);
            break;
        case 2:
            readAllStudents(students);
            break;
        case 3:
            filterScholarship(students);
            break;
        case 4:
            updateProfile(students);
            break;
        case 5:
            break;
        case 6:
            complianceVerify(students);
            break;
        case 7:
            academicStats(students);
            break;
        case 8:
            dataNormalization(students);
            break;
        case 0:
            running = false;
            alert("Xin vĩnh biệt !!!");
            break;
        default:
            alert("Nhập sai số !!!");
    }
}