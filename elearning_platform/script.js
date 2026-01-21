// SIGNUP
function signup() {
  const user = document.getElementById("signupUser").value;
  const pass = document.getElementById("signupPass").value;
  const level = document.getElementById("skillLevel").value;

  if (!user || !pass || !level) {
    alert("Please fill all fields");
    return;
  }

  const data = {
    username: user,
    password: pass,
    level: level,
    progress: 0
  };

  localStorage.setItem("userData", JSON.stringify(data));
  alert("Signup successful");
  window.location.href = "login.html";
}

// LOGIN
function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  const data = JSON.parse(localStorage.getItem("userData"));

  if (!data || user !== data.username || pass !== data.password) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("loggedIn", "true");
  window.location.href = "dashboard.html";
}

// DASHBOARD
function loadDashboard() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }

  const data = JSON.parse(localStorage.getItem("userData"));
  document.getElementById("welcome").innerText =
    "Welcome, " + data.username;

  let courses = [];
  if (data.level === "beginner") {
    courses = ["Digital Literacy", "Communication Skills"];
  } else if (data.level === "intermediate") {
    courses = ["Resume Building", "Interview Preparation"];
  } else {
    courses = ["Technical Basics", "Advanced Interview Skills"];
  }

  const list = document.getElementById("courseList");
  list.innerHTML = "";
  courses.forEach(c => {
    const li = document.createElement("li");
    li.innerText = c;
    list.appendChild(li);
  });

  document.getElementById("progressText").innerText =
    data.progress + "% completed";
}

// COMPLETE COURSE
function completeCourse() {
  const data = JSON.parse(localStorage.getItem("userData"));
  if (data.progress < 100) {
    data.progress += 25;
    localStorage.setItem("userData", JSON.stringify(data));
    loadDashboard();
  } else {
    alert("All courses completed!");
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}
