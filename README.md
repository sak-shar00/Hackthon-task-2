# 🎓 Multi-Step Admission Form Application

A professional, production-ready admission form built with React JS and Tailwind CSS. This application demonstrates industry-level best practices for multi-step forms with comprehensive validation, state management, and an excellent user experience.

## 📋 Project Overview

This is a **4-step structured admission form** that simulates a real-world admission or onboarding process. The form is divided into 4 logical steps to prevent user overwhelm and provides a clear progression through the application process.

### ✨ Key Features

- ✅ **Multi-Step Form** - 4 sequential steps with visual progress tracking
- ✅ **Real-time Validation** - Instant form validation using Zod schema validation
- ✅ **React Hook Form Integration** - Efficient form state management
- ✅ **Context API** - Centralized state management across all steps
- ✅ **Responsive Design** - Beautiful UI with Tailwind CSS
- ✅ **Data Persistence** - Form data maintained across steps
- ✅ **Review & Submit** - Final review screen before submission
- ✅ **Success Screen** - Confirmation screen with reference ID
- ✅ **Form Reset** - Ability to restart the form after submission
- ✅ **Mobile Friendly** - Works seamlessly on all devices

## 📁 Project Structure

```
task2/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── ProgressBar.jsx      # Visual progress indicator (1-4 steps)
│   │   ├── ReviewCard.jsx       # Card component for review step
│   │   └── StepNavigation.jsx   # Current step indicator
│   │
│   ├── context/                 # State management
│   │   └── FormContext.jsx      # Context API for form data
│   │
│   ├── schemas/                 # Zod validation schemas
│   │   ├── step1Schema.js       # Personal details validation
│   │   ├── step2Schema.js       # Academic details validation
│   │   ├── step3Schema.js       # Address & Guardian validation
│   │   └── finalSchema.js       # Combined final validation
│   │
│   ├── steps/                   # Step components
│   │   ├── Step1.jsx            # Personal Details Form
│   │   ├── Step2.jsx            # Academic Details Form
│   │   ├── Step3.jsx            # Address & Guardian Form
│   │   └── Step4.jsx            # Review & Submit
│   │
│   ├── utils/                   # Utility functions
│   │   └── subjectsByClass.js   # Subject mapping by class
│   │
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles
│   ├── index.css                # Base styles
│   └── main.jsx                 # Entry point
│
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── README.md                    # Documentation
```

## 📝 Form Structure

### **Step 1: Personal Details** 👤

- Full Name (validation: min 2 chars, letters only)
- Email Address (valid email format)
- Mobile Number (Indian format: 10 digits starting with 6-9)
- Class (9, 10, 11, 12)
- Board (CBSE, ICSE, State Board)
- Preferred Language (English, Hindi, Hinglish)

### **Step 2: Academic Details** 🎓

- Select Subjects (dynamic based on class selected)
- Exam Goal (Board Excellence, Concept Mastery, Competitive Prep)
- Weekly Study Hours (1-40 hours)
- Scholarship Application (checkbox)
- Last Exam Percentage (conditional, required if scholarship=true)
- Achievements (optional text field)

### **Step 3: Address & Guardian** 🏠

- **Address Section:**
  - PIN Code (6 digits)
  - State/UT
  - City
  - Full Address
- **Guardian Details:**
  - Guardian Name (letters only)
  - Guardian Mobile Number
- **Payment Preferences:**
  - Payment Plan (Quarterly, Half-Yearly, Annual)
  - Payment Mode (UPI, Card, Net Banking)

### **Step 4: Review & Submit** ✅

- Review all entered data organized by section
- Final submission with confirmation
- Success screen with reference ID generation
- Option to submit another form

## 🛠️ Technology Stack

| Technology              | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| **React 19**            | UI library for building interactive components |
| **Vite**                | Fast build tool and development server         |
| **Tailwind CSS 4**      | Utility-first CSS framework for styling        |
| **React Hook Form**     | Efficient form state management                |
| **Zod**                 | TypeScript-first schema validation             |
| **@hookform/resolvers** | Integration between react-hook-form and Zod    |

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone/Extract the project:**

```bash
cd task2
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start development server:**

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## ✅ Validation Rules

### Step 1 - Personal Details

| Field     | Rules                                    |
| --------- | ---------------------------------------- |
| Full Name | 2-60 characters, letters and spaces only |
| Email     | Valid email format                       |
| Mobile    | Indian format (6-9 followed by 9 digits) |
| Class     | Must select a class                      |
| Board     | Must select a board                      |
| Language  | Must select a language                   |

### Step 2 - Academic Details

| Field        | Rules                               |
| ------------ | ----------------------------------- |
| Subjects     | At least 1 subject required         |
| Exam Goal    | Must select a goal                  |
| Weekly Hours | 1-40 hours required                 |
| Scholarship  | Boolean checkbox                    |
| Percentage   | 0-100, required if scholarship=true |
| Achievements | Optional text                       |

### Step 3 - Address & Guardian

| Field           | Rules                   |
| --------------- | ----------------------- |
| PIN Code        | Exactly 6 digits        |
| State           | Min 2 characters        |
| City            | Min 2 characters        |
| Address         | 10-120 characters       |
| Guardian Name   | Letters and spaces only |
| Guardian Mobile | Indian format required  |
| Payment Plan    | Must select a plan      |
| Payment Mode    | Must select a mode      |

## 🎨 UI/UX Features

### Visual Progress Tracking

- Step indicator (1/4, 2/4, 3/4, 4/4)
- Progress bar showing completed steps
- Visual indicators for current and completed steps

### Form Enhancements

- Real-time field validation with error messages
- Disabled submit button until form is valid
- Responsive input styling with focus states
- Color-coded sections (personal, academic, address, payment)
- Smooth animations between steps

### Success Screen

- Celebratory emoji animation
- Confirmation message with user's email
- Unique reference ID generation
- Option to submit another form (with data reset)

## 🔄 Data Flow

```
User Input (Step 1)
       ↓
FormContext.updateFormData()
       ↓
Data Stored in Context
       ↓
User progresses to Step 2
       ↓
Previous data retained + New Step data added
       ↓
... (repeats for Step 3)
       ↓
Step 4 - Data Review
       ↓
Submit Form
       ↓
Success Screen
       ↓
Optional Reset with resetFormData()
```

## 🔐 Data Management

The application uses **React Context API** for centralized state management:

```jsx
// FormContext provides:
- formData: Current form state (all steps combined)
- updateFormData(stepData): Update form with new step data
- resetFormData(): Clear all form data for restart
```

All form data is **client-side only** for this demo. In production, you would:

1. Validate data on backend
2. Store in database
3. Send confirmation email
4. Generate actual admission ID

## 🧪 Testing the Form

### Happy Path

1. Fill all required fields correctly
2. Click "Next" to progress through steps
3. Review data on Step 4
4. Submit form
5. See success screen with reference ID

### Edge Cases

- Try submitting with empty fields (button stays disabled)
- Try entering invalid email (validation error shown)
- Try entering non-numeric mobile (validation error shown)
- Click "Back" buttons to edit previous steps
- Submit another form using "Submit Another Form" button

## 📱 Responsive Design

The form is fully responsive and works on:

- ✅ Desktop (1920px and above)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

Tailwind CSS ensures adaptive layouts for all screen sizes.

## 🎯 Best Practices Implemented

1. **Component Modularity** - Each step is a separate component
2. **Separation of Concerns** - Schemas, components, context isolated
3. **DRY Principle** - Reusable ReviewCard component
4. **Form Validation** - Zod provides runtime type safety
5. **Accessibility** - Proper labels and semantic HTML
6. **Performance** - React Hook Form minimizes re-renders
7. **UX Patterns** - Progress tracking, error messages, success states
8. **Code Organization** - Clear folder structure
9. **Error Handling** - Comprehensive validation messages
10. **Scalability** - Easy to add new fields or steps

## 🚀 Production Considerations

For production deployment, consider:

1. **Backend Integration:**

   - Add API endpoint for form submission
   - Implement server-side validation
   - Store data in database

2. **Security:**

   - CSRF protection
   - Input sanitization
   - Rate limiting
   - Data encryption

3. **Analytics:**

   - Track form completion rates
   - Monitor step drop-off
   - Form field interactions

4. **Email:**

   - Send confirmation emails
   - Create actual admission IDs
   - Automate follow-up emails

5. **Error Handling:**
   - Network error recovery
   - Timeout handling
   - User-friendly error messages

## 📞 Support

For issues or questions about the implementation, refer to:

- [React Documentation](https://react.dev)
- [Vite Guide](https://vite.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
