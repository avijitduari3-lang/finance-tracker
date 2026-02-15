import React, { useState } from "react";
import {
BrowserRouter,
Routes,
Route,
Navigate,
useNavigate
} from "react-router-dom";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);


// LOGIN PAGE
function LoginPage({ email, setEmail, password, setPassword, login }) {

const navigate = useNavigate();

return (
<div style={{ textAlign: "center", marginTop: "100px" }}>

<h2>Login</h2>

<input
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>

<br/><br/>

<button onClick={login}>
Login
</button>

<br/><br/>

<button onClick={() => navigate("/signup")}>
Signup
</button>

</div>
);

}


// SIGNUP PAGE
function SignupPage({ email, setEmail, password, setPassword, signup }) {

const navigate = useNavigate();

return (
<div style={{ textAlign: "center", marginTop: "100px" }}>

<h2>Signup</h2>

<input
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>

<br/><br/>

<button onClick={signup}>
Signup
</button>

<br/><br/>

<button onClick={() => navigate("/")}>
Login
</button>

</div>
);

}


// DASHBOARD PAGE
function Dashboard({

logout,
transactions,
amount,
setAmount,
category,
setCategory,
type,
setType,
date,
setDate,
addTransaction,
categories,
view,
setView,
dailyChartData,
monthlyChartData,
selectedDate,
setSelectedDate,
selectedExpense,
balance

}) {

return (

<div style={{ padding: "20px" }}>

<button onClick={logout} style={{ float: "right" }}>
Logout
</button>

<h1>Finance Dashboard</h1>

<h2>Balance ₹{balance}</h2>


<input
type="number"
placeholder="Amount"
value={amount}
onChange={(e) => setAmount(e.target.value)}
/>

<br/><br/>

<input
type="date"
value={date}
onChange={(e) => setDate(e.target.value)}
/>

<br/><br/>

<select
value={category}
onChange={(e) => setCategory(e.target.value)}
>

<option value="">Select Category</option>

{categories.map((cat, index) => (
<option key={index}>{cat}</option>
))}

</select>

<br/><br/>

<select
value={type}
onChange={(e) => setType(e.target.value)}
>

<option value="expense">Expense</option>
<option value="income">Income</option>

</select>

<br/><br/>

<button onClick={addTransaction}>
Add Transaction
</button>


<hr/>

<button onClick={() => setView("daily")}>
Daily Chart
</button>

<button onClick={() => setView("monthly")}>
Monthly Chart
</button>

<button onClick={() => setView("calendar")}>
Calendar
</button>

<hr/>

{view === "daily" && <Bar data={dailyChartData}/>}

{view === "monthly" && <Bar data={monthlyChartData}/>}

{view === "calendar" && (

<div>

<Calendar
onChange={setSelectedDate}
value={selectedDate}
/>

<h3>
Selected Expense ₹{selectedExpense}
</h3>

</div>

)}

<hr/>

<h3>Transactions</h3>

{transactions.map((t, index) => (

<div key={index}>
₹{t.amount} | {t.category} | {t.type} | {t.date}
</div>

))}

</div>

);

}


// MAIN APP
function AppWrapper() {

return (

<BrowserRouter>
<App/>
</BrowserRouter>

);

}


function App() {

const [user, setUser] = useState(localStorage.getItem("user"));

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [transactions, setTransactions] = useState([]);

const [amount, setAmount] = useState("");
const [category, setCategory] = useState("");
const [type, setType] = useState("expense");

const today = new Date().toISOString().slice(0,10);

const [date, setDate] = useState(today);

const [selectedDate, setSelectedDate] = useState(new Date());

const [view, setView] = useState("daily");


const categories = [

"Food",
"Travel",
"Shopping",
"Salary",
"Entertainment",
"Medical",
"Home Rent",
"Mobile Recharge",
"Others"

];


// LOGIN
const login = async () => {

const res = await fetch("http://localhost:5000/login", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({ email, password })

});

const data = await res.json();

if (data.success) {

setUser(email);
localStorage.setItem("user", email);

} else {

alert("Invalid Login");

}

};


// SIGNUP
const signup = async () => {

const res = await fetch("http://localhost:5000/signup", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({ email, password })

});

const data = await res.json();

alert(data.message);

if (data.success) {

setUser(email);
localStorage.setItem("user", email);

}

};


// LOGOUT
const logout = () => {

setUser(null);
localStorage.removeItem("user");

};


// ADD TRANSACTION
const addTransaction = () => {

const newTransaction = {

amount: Number(amount),
category,
type,
date

};

setTransactions([...transactions, newTransaction]);

};


// BALANCE
const income =
transactions
.filter(t => t.type === "income")
.reduce((a,b)=>a+b.amount,0);

const expense =
transactions
.filter(t => t.type === "expense")
.reduce((a,b)=>a+b.amount,0);

const balance = income - expense;


// DAILY CHART
const dailyData = {};

transactions.forEach(t => {

if (t.type === "expense") {

dailyData[t.date] =
(dailyData[t.date] || 0) + t.amount;

}

});

const dailyChartData = {

labels: Object.keys(dailyData),

datasets: [

{
label: "Daily Expense",
data: Object.values(dailyData),
backgroundColor: "red"
}

]

};


// MONTHLY CHART
const monthlyData = {};

transactions.forEach(t => {

if (t.type === "expense") {

const m =
new Date(t.date)
.toLocaleString("default",{month:"short"});

monthlyData[m] =
(monthlyData[m] || 0) + t.amount;

}

});

const monthlyChartData = {

labels: Object.keys(monthlyData),

datasets: [

{
label: "Monthly Expense",
data: Object.values(monthlyData),
backgroundColor: "blue"
}

]

};


// SELECTED DATE EXPENSE
const selectedExpense =
transactions
.filter(t =>
t.date === selectedDate.toISOString().slice(0,10)
&& t.type === "expense"
)
.reduce((a,b)=>a+b.amount,0);


// ROUTES
return (

<Routes>

<Route
path="/"
element={
user ?
<Navigate to="/dashboard"/>
:
<LoginPage
email={email}
setEmail={setEmail}
password={password}
setPassword={setPassword}
login={login}
/>
}
/>

<Route
path="/signup"
element={
<SignupPage
email={email}
setEmail={setEmail}
password={password}
setPassword={setPassword}
signup={signup}
/>
}
/>

<Route
path="/dashboard"
element={
user ?
<Dashboard
logout={logout}
transactions={transactions}
amount={amount}
setAmount={setAmount}
category={category}
setCategory={setCategory}
type={type}
setType={setType}
date={date}
setDate={setDate}
addTransaction={addTransaction}
categories={categories}
view={view}
setView={setView}
dailyChartData={dailyChartData}
monthlyChartData={monthlyChartData}
selectedDate={selectedDate}
setSelectedDate={setSelectedDate}
selectedExpense={selectedExpense}
balance={balance}
/>
:
<Navigate to="/"/>
}
/>

</Routes>

);

}


export default AppWrapper;