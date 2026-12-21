## Project Title
Medicare : Medical Appointment & Booking App

- Description
MediCare is a React-based medical appointment booking application that allows patients to explore doctors, search for medical specialists, book appointments, and manage their existing appointments. The application provides a responsive interface and uses JSON Server as a simulated REST API.

## Features Implemented

Doctors
- Browse available doctors.
- View doctor details.
- Search doctors by name.
- Filter doctors by specialty.
- Add and remove favorite doctors.

Appointments
- Book medical appointments.
- View all appointments.
- Update/Reschedule existing appointments.
- Cancel appointments.
- Validate appointment forms.

User Profile
- View personal information.
- Edit personal information.
- View favorite doctors.
- Remove doctors from favorites.

Additional Features
- Responsive design.
- Loading states.
- Error states.
- Empty states.
- Custom 404 page.
- Form validation.
- Global state management.

## Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- Zustand
- React Hook Form
- JSON Server
- Lucide React
- CSS

## Installation

Clone the repository:
- git clone https://github.com/mariamshokry5/React_Project.git

Navigate to the project directory:
- cd React_Project

Install dependencies:
- npm install

## Running the Application

Start JSON Server:
- npm run server

The API will be available at:
- http://localhost:3000

Start React in another terminal:
- npm run dev

Public deployment URL from Vercel:
- https://reactprojectmedicare.vercel.app/

## API Endpoints

Method     Endpoint            Description

GET        /doctors            Get all doctors

GET        /doctors/:id        Get one doctor

GET        /appointments       Get all appointments

POST       /appointments       Create appointment

PUT        /appointments/:id   Update appointment

DELETE     /appointments/:id   Delete appointment

## Screenshots

### Home / Doctors
![Doctors page](screenshots/home.png)

### Doctor Card
![Doctor card](screenshots/doctor_page.png)

### Booking
![Book appointment](screenshots/booking_page.png)

### Appointments
![My appointmenets](screenshots/appointments_page.png)

### Profile
![Profile page](screenshots/profile_page.png)