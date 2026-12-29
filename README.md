# Work-Flow-Engine-
# 🎓 Student Admission Workflow Management System

## 📌 Project Overview

The Student Admission Workflow Management System is a web-based application developed to automate and manage the complete student admission process.

This system helps students register, submit admission applications, provide document details, and track their admission status.

The administrator can verify applications, review student details, approve or reject applications, and manage the admission process.

The main aim of this project is to reduce manual paperwork, save time, improve efficiency, and make the admission process easier and faster.

---

## 🎯 Objectives

- Automate the student admission process.
- Provide online student registration.
- Allow students to submit admission applications.
- Maintain student information in a database.
- Enable administrators to verify applications.
- Provide application status tracking.
- Reduce manual paperwork and human errors.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend Programming |
| Flask | Web Framework |
| HTML | Frontend Structure |
| CSS | Website Styling |
| JavaScript | Frontend Interaction |
| SQLite | Database |
| GitHub | Source Code Management |
| AWS Step Functions | Cloud Workflow Orchestration (planned integration) |

---

## ⚙️ Main Features

### 1. Student Registration
- Students can create an account.
- Students enter their name, email, and password.
- Account details are stored in the database.

### 2. Student Login
- Secure login using email and password.
- Separate access for students and administrators.

### 3. Admission Application
- Students can select their preferred course.
- Enter educational qualifications.
- Submit marks and contact details.
- Provide document checklist information.

### 4. Document Verification
- Administrator can review submitted document details.
- Application verification status can be updated.

### 5. Admin Dashboard
- View all student applications.
- Check student information.
- Update admission application status.
- Approve or reject applications.

### 6. Application Tracking
Students can check their application status:

- Pending
- Under Review
- Documents Verified
- Approved
- Rejected

### 7. Admission Confirmation
Once the application is approved, the student can see the final admission status on the dashboard.

---

## 🔄 Workflow Diagram

```text
       Student Registration
                |
                v
        Student Login
                |
                v
      Admission Application
                |
                v
       Document Submission
                |
                v
       Document Verification
                |
                v
         Admin Review
                |
                v
       Application Decision
                |
          +-----+-----+
          |           |
          v           v
       Approved     Rejected
          |
          v
   Admission Confirmation
          |
          v
    Student Notification
```

---

## 📂 Project Structure

```text
Student_Admission_Workflow/
│
├── app.py
├── requirements.txt
├── README.md
│
└── templates/
    ├── home.html
    ├── register.html
    ├── login.html
    ├── apply.html
    ├── dashboard.html
    └── admin.html
```

---

## 💻 Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd Student_Admission_Workflow
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Run the Application

```bash
python app.py
```

### Step 5: Open in Browser

```text
http://127.0.0.1:5000
```

---

## 🗄️ Database Information

The project uses SQLite database.

Two main tables are used:

### Users Table

Stores:
- User ID
- Student Name
- Email
- Password Hash
- User Role

### Applications Table

Stores:
- Application ID
- Student ID
- Course
- Phone Number
- Qualification
- Marks
- Document Checklist
- Application Status
- Admin Remarks

---

## ☁️ Cloud Computing Concept

This project demonstrates workflow automation concepts in cloud computing.

A workflow engine coordinates multiple tasks and manages their execution.

The proposed cloud integration uses AWS Step Functions to coordinate:

1. Student Registration
2. Application Submission
3. Document Verification
4. Admin Approval
5. Admission Confirmation
6. Notification

Note: The current version uses Flask-based workflow logic. AWS Step Functions integration is a planned enhancement.

---

## 🚀 Future Enhancements

- AWS Step Functions integration.
- Cloud database integration.
- Online document upload.
- Email and SMS notifications.
- Online admission fee payment.
- Automatic application verification.
- Student admission analytics dashboard.
- PDF admission letter generation.

---

## 🎓 Project Benefits

- Reduces manual paperwork.
- Saves time and effort.
- Improves admission management.
- Provides transparent application tracking.
- Makes student information easier to manage.
- Supports future cloud-based automation.

---

## 👨‍💻 Author

Project Name: Student Admission Workflow Management System

Project Type: College Academic Project

Domain: Cloud Computing

Backend: Python Flask

Database: SQLite

---

## 📜 License

This project is created for educational and academic purposes.
