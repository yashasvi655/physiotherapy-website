# PhysioCare – Physiotherapy Website

A modern, responsive physiotherapy website built using React and Vite. The website provides information about physiotherapy services, the clinic, and contact details through a simple and user-friendly interface.

## Live Demo

- **Website:** https://physiotherapy-website-physiocare-54ove9b7v.vercel.app
- **GitHub Repository:** https://github.com/yashasvi655/physiotherapy-website

## About the Project

PhysioCare is a frontend website developed for a physiotherapy clinic. Its purpose is to help visitors understand the clinic's services, learn about its approach to treatment, and easily find contact information.

The website focuses on a clean design, easy navigation, reusable components, and responsive layouts for different screen sizes.

## Pages

### 1. Home Page
- Introduction to the clinic.
- Hero section with a clear call-to-action.
- Overview of physiotherapy services.
- Treatment approach and key benefits.
- Featured specialists or team section.
- Testimonials section, if implemented.
- Appointment or contact call-to-action.

### 2. About Page
- Introduction to the clinic.
- Mission and vision.
- Information about physiotherapy expertise.
- Treatment methods and approach.
- Reasons to choose the clinic.
- Additional clinic information and call-to-action.

### 3. Contact Page
- Contact information.
- Contact form with input fields.
- Form validation.
- Success message after valid submission.
- Location and other contact details, if implemented.

## Technologies Used

- **React.js** – Building the user interface.
- **Vite** – Development server and build tool.
- **React Router DOM** – Navigation between pages.
- **HTML5** – Website structure.
- **CSS3** – Styling and responsive layouts.
- **JavaScript** – Functionality and form validation.
- **Lucide React** – Icons.
- **Git and GitHub** – Version control and source code management.
- **Vercel** – Website deployment.

## Project Structure

```text
physiotherapy-website/
│
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── DoctorCard.jsx
│   │   ├── Testimonial.jsx
│   │   └── AppointmentCTA.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── Home.css
│   │   ├── About.css
│   │   └── Contact.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

*Note: This structure is illustrative. Keep it consistent with the files actually present in your project.*

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd physiotherapy-website
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the website**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build |

## Responsive Design

The website is designed to work across different devices:

- Desktop computers
- Laptops
- Tablets
- Mobile phones

Responsive styling uses CSS Flexbox, CSS Grid, and media queries to adjust layouts according to screen size.

## Form Functionality

The contact form includes frontend validation to check user input before displaying a success message.

**Note:** The form currently works on the frontend only. It does not send or store submitted information because no backend or form submission service is connected.

## Deployment

The website can be deployed using Vercel.

1. Push the project to GitHub.
2. Log in to Vercel.
3. Import the GitHub repository.
4. Select Vite as the framework if prompted.
5. Keep the build command as `npm run build`.
6. Keep the output directory as `dist`.
7. Click Deploy.

After deployment, add your live website URL to the Live Demo section above.

## Future Improvements

- Connect the contact form to a backend.
- Add online appointment booking.
- Integrate WhatsApp contact functionality.
- Add a database to manage appointment requests.
- Improve accessibility and performance.

## Author

**Yashasvi Gupta**  
B.Tech – Computer Science and Engineering

---

*This project was developed as part of a Web Development Intern/Trainee assessment.*
