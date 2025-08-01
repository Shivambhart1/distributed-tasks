# 📊 Agent Management & Task Distribution System

A full-stack application to manage agents, upload and validate CSV/XLSX files, and evenly distribute tasks among agents. Built with **Next.js (React)** for frontend and **Node.js, Express, MongoDB** for backend.

---

## 🚀 Features

### 🔐 Authentication
- JWT-based login and session handling.
- Passwords hashed using bcrypt.
- Redux used to store user session.
- Auto-redirect to `/dashboard` on valid token.

### 👤 Agent Management
- Add new agents with:
  - Name
  - Email (unique)
  - Mobile (unique, with country code)
  - Address
  - Password (hashed securely)
- Validates:
  - Email format
  - Password strength
  - Mobile number format

### 📤 CSV Upload & Task Distribution
- Upload `.csv`, `.xlsx`, or `.xls` file.
- Required fields in file:
  - `FirstName` (Text)
  - `Phone` (Number)
  - `Notes` (Text)
- Validates file and content structure.
- Evenly distributes rows to 5 agents.
  - If not divisible by 5, extra rows distributed sequentially.
- Saves distributed data to MongoDB.
- View tasks by agent in frontend table.

---

## 🛠 Tech Stack

| Layer       | Tech                             |
|-------------|----------------------------------|
| Frontend    | Next.js, Tailwind CSS, Redux     |
| Backend     | Node.js, Express.js              |
| Database    | MongoDB, Mongoose                |
| File Upload | Multer, csv-parser, xlsx         |
| Auth        | JWT, Bcrypt                      |
| State Mgmt  | Redux Toolkit                    |

---

## 📁 API Endpoints

| Method | Route                | Description                        |
|--------|----------------------|------------------------------------|
| POST   | `/api/agent/add`     | Register a new agent               |
| POST   | `/api/user/signup`   | User signup                        |
| POST   | `/api/user/login`    | User login                         |
| POST   | `/api/tasks/upload`  | Upload CSV/XLSX and distribute     |
| GET    | `/api/tasks/agent/:id` | Get tasks assigned to an agent    |

---

## 🧪 Sample CSV File

```csv
FirstName,Phone,Notes
John,1234567890,Call for renewal
Alice,9876543210,Follow up with mail
Mark,8899001122,Confirm address
Jane,7788996655,Send invoice
Tom,6677889900,Pending approval
Harry,9988776655,Delivery due
Ron,4455667788,Wrong number
Emma,1231231234,VIP client
Lily,9990008888,Request for callback
Jake,8887776666,Document needed
```

---

## 🧠 Edge Case Handling

### 🧍 Not Enough Agents
- If agents < 5, task upload fails:
  > "At least 5 agents are required to distribute tasks."

### ❌ Invalid File Type
- Only accepts `.csv`, `.xlsx`, `.xls`
- Otherwise:
  > "Only CSV, XLSX, and XLS files are allowed"

### ⚠️ Invalid File Content
- File must include `FirstName`, `Phone`, `Notes`
- Missing fields or empty file triggers:
  > "No valid rows found in the file"

### 🔐 Duplicate Agent Info
- Agent email or mobile already exists:
  > "Agent with this email already exists"

### 📛 Password Policy
- Must include:
  - 8+ characters
  - At least 1 uppercase
  - 1 lowercase
  - 1 number
- Else:
  > "Password must contain uppercase, lowercase, and number"

### 🔁 Redirects
- After signup, token is cleared to prevent redirect loop on `/login`
- After Login, user is redirected to dashboard and will not be able to access login route unless hey logout.
- Opening the app for the first time redirects user to the login page
- If a valid token exists from a previous session, the user is automatically redirected to the dashboard, bypassing the login page.

---

## 🧰 Setup Instructions

### 1. Clone the Repo

```bash
git clone https://github.com/yourusername/agent-task-system.git
cd agent-task-system
```

---

### 2. Backend Setup

```bash
cd backend
npm install
mkdir uploads  # required for storing temp uploads
```

#### Create `.env` file

```env
PORT=5000
MONGO_URI=your_db_uri
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm start
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start frontend:

```bash
npm run dev
```

Runs at: [http://localhost:3000](http://localhost:3000)

---

## 📤 How to Upload Tasks

1. Login to your dashboard
2. Click **Upload Tasks** on the left corner of navigation bar
3. Choose a valid `.csv`, `.xlsx`, or `.xls` file
4. The file is parsed and distributed among 5 agents
5. Tasks saved in MongoDB and viewable on dashboard

---

## 🧾 Displaying Tasks

A UI component fetches `/api/tasks/agent/:agentId` and shows:
- Agent Info
- Assigned Task List:
  - First Name
  - Phone
  - Notes

---

## 🧑 Author

Made with 💻 by Shivam Bharti

---