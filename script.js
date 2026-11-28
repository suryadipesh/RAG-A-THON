const P = { home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>', user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', trend: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>', mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>', clip: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>', bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>', pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', check: '<path d="M20 6 9 17l-5-5"/>', alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>', target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>', send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3Z"/>', plus: '<path d="M5 12h14M12 5v14"/>', trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>', ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const defaultSkills = ["Java", "HTML", "CSS", "JavaScript"];
const jobs = [
    { id: 1, title: "Frontend Developer Intern", company: "PixelCraft Labs", type: "Internship", mode: "Hybrid", location: "Bengaluru, India", skills: ["HTML", "CSS", "JavaScript", "React", "Git"], about: "Build responsive interfaces and collaborate with product designers." },
    { id: 2, title: "Software Engineer Intern", company: "Nexora Technologies", type: "Internship", mode: "On-site", location: "Bengaluru, India", skills: ["Java", "DSA", "OOP", "SQL", "Git"], about: "Work on backend services, APIs and core engineering tasks." },
    { id: 3, title: "Junior Web Developer", company: "BrightWeb Studio", type: "Full-time", mode: "Remote", location: "India", skills: ["HTML", "CSS", "JavaScript", "React", "REST API"], about: "Create accessible web experiences and maintain production websites." },
    { id: 4, title: "Data Analyst Intern", company: "InsightLoop", type: "Internship", mode: "Hybrid", location: "Pune, India", skills: ["Python", "SQL", "Excel", "Statistics", "Power BI"], about: "Turn datasets into insights, reports and useful dashboards." },
    { id: 5, title: "AI / ML Intern", company: "Aster AI", type: "Internship", mode: "Remote", location: "India", skills: ["Python", "Machine Learning", "Pandas", "NumPy", "Statistics"], about: "Prototype machine learning workflows and evaluate model outputs." },
    { id: 6, title: "Java Developer Trainee", company: "CodeHarbor", type: "Full-time", mode: "On-site", location: "Hyderabad, India", skills: ["Java", "DSA", "OOP", "SQL", "Spring Boot"], about: "Learn production Java development with an engineering team." }];
const paths = { "Software Development": ["Data Structures & Algorithms", "Object-Oriented Programming", "SQL and database design", "REST APIs and backend project"], "Web Development": ["JavaScript fundamentals", "React and component design", "Responsive UI and accessibility", "REST APIs and deployment"], "Data Science": ["Python for data analysis", "Statistics and probability", "Pandas, NumPy and visualization", "SQL and a portfolio analysis project"], "AI / Machine Learning": ["Python and NumPy", "Statistics and linear algebra", "Machine learning fundamentals", "Build and evaluate an ML project"], Cybersecurity: ["Networking fundamentals", "Linux and command line", "Web security and OWASP basics", "Hands-on labs and write-ups"], "Product / UI UX": ["User research fundamentals", "Wireframing and prototyping", "Design systems and accessibility", "Case study portfolio"] };
const stepDesc = ["Understand the fundamentals. Use a beginner tutorial and solve 5 small exercises.", "Practise with a focused mini-project and commit your progress to GitHub.", "Learn common interview questions and apply the concept in your project.", "Publish a polished project README, demo and short explanation."];
const questionBank = { "behavioral": [{ "category": "Communication", "difficulty": "Beginner", "question": "How would you explain a technical idea to someone without a technical background?" }, { "category": "Communication", "difficulty": "Beginner", "question": "What would you do if a teammate misunderstood your message?" }, { "category": "Communication", "difficulty": "Intermediate", "question": "Describe a time you communicated an important change to a group." }, { "category": "Communication", "difficulty": "Advanced", "question": "How would you handle stakeholders with conflicting priorities?" }, { "category": "Teamwork", "difficulty": "Beginner", "question": "What makes someone a helpful team member?" }, { "category": "Teamwork", "difficulty": "Beginner", "question": "How would you contribute to a team project as a newcomer?" }, { "category": "Teamwork", "difficulty": "Intermediate", "question": "Describe a team project and your contribution to it." }, { "category": "Teamwork", "difficulty": "Intermediate", "question": "Tell me about a time your team struggled with a deadline." }, { "category": "Teamwork", "difficulty": "Advanced", "question": "How would you address a repeated collaboration problem?" }, { "category": "Leadership", "difficulty": "Beginner", "question": "What does good leadership mean to you?" }, { "category": "Leadership", "difficulty": "Beginner", "question": "How can you take responsibility without being the team leader?" }, { "category": "Leadership", "difficulty": "Intermediate", "question": "Describe a time you helped motivate a group." }, { "category": "Leadership", "difficulty": "Intermediate", "question": "How would you divide tasks in a small student project?" }, { "category": "Leadership", "difficulty": "Advanced", "question": "How would you lead when project requirements are unclear?" }, { "category": "Problem-solving", "difficulty": "Beginner", "question": "What steps do you take when you do not know how to solve a problem?" }, { "category": "Problem-solving", "difficulty": "Beginner", "question": "How do you break a large task into smaller parts?" }, { "category": "Problem-solving", "difficulty": "Intermediate", "question": "Describe a difficult problem you solved during a project." }, { "category": "Problem-solving", "difficulty": "Intermediate", "question": "Tell me about a time your first solution did not work." }, { "category": "Problem-solving", "difficulty": "Advanced", "question": "How would you compare several possible solutions to a complex problem?" }, { "category": "Time management", "difficulty": "Beginner", "question": "How do you organise your tasks for a busy week?" }, { "category": "Time management", "difficulty": "Beginner", "question": "What would you do if two assignments had the same deadline?" }, { "category": "Time management", "difficulty": "Intermediate", "question": "Describe a time you completed multiple tasks under time pressure." }, { "category": "Time management", "difficulty": "Intermediate", "question": "How do you estimate time for an unfamiliar task?" }, { "category": "Time management", "difficulty": "Advanced", "question": "How would you reprioritise when an urgent task is added?" }, { "category": "Adaptability", "difficulty": "Beginner", "question": "How do you respond when plans change unexpectedly?" }, { "category": "Adaptability", "difficulty": "Beginner", "question": "How do you begin learning an unfamiliar tool?" }, { "category": "Adaptability", "difficulty": "Intermediate", "question": "Describe a time you had to learn something quickly." }, { "category": "Adaptability", "difficulty": "Intermediate", "question": "Tell me about feedback that changed your approach." }, { "category": "Adaptability", "difficulty": "Advanced", "question": "How would you help a team adapt to changing requirements?" }, { "category": "Decision-making", "difficulty": "Beginner", "question": "What information do you consider before making a decision?" }, { "category": "Decision-making", "difficulty": "Beginner", "question": "How do you choose between two equally important tasks?" }, { "category": "Decision-making", "difficulty": "Intermediate", "question": "Describe a difficult decision you made in a project." }, { "category": "Decision-making", "difficulty": "Intermediate", "question": "How do you decide when you do not have all the information?" }, { "category": "Decision-making", "difficulty": "Advanced", "question": "How would you explain a decision your team disagrees with?" }, { "category": "Conflict resolution", "difficulty": "Beginner", "question": "How would you respond if a teammate disagreed with your idea?" }, { "category": "Conflict resolution", "difficulty": "Beginner", "question": "What would you do if you noticed tension in a project group?" }, { "category": "Conflict resolution", "difficulty": "Intermediate", "question": "Describe a disagreement you helped resolve." }, { "category": "Conflict resolution", "difficulty": "Intermediate", "question": "How would you handle a teammate who misses assigned work?" }, { "category": "Conflict resolution", "difficulty": "Advanced", "question": "How would you mediate a disagreement between two experienced teammates?" }, { "category": "Motivation", "difficulty": "Beginner", "question": "What motivates you to learn new skills?" }, { "category": "Motivation", "difficulty": "Beginner", "question": "How do you stay focused on a long-term goal?" }, { "category": "Learning", "difficulty": "Intermediate", "question": "Describe a skill you learned independently and how you practised it." }, { "category": "Learning", "difficulty": "Intermediate", "question": "What do you do when feedback is difficult to hear?" }, { "category": "Ownership", "difficulty": "Intermediate", "question": "Tell me about a mistake you made and what you learned." }, { "category": "Ownership", "difficulty": "Advanced", "question": "How would you communicate a delay caused by your own estimate?" }, { "category": "Integrity", "difficulty": "Beginner", "question": "What would you do if you found an error in work you had submitted?" }, { "category": "Integrity", "difficulty": "Intermediate", "question": "How would you respond if asked to take credit for someone else's work?" }, { "category": "Customer focus", "difficulty": "Intermediate", "question": "How would you respond to a user unhappy with a feature?" }, { "category": "Prioritisation", "difficulty": "Advanced", "question": "How would you balance quality, time and limited resources?" }, { "category": "Career goals", "difficulty": "Beginner", "question": "What kind of role would you like to grow into over the next few years?" }], "technical": [{ "category": "Java", "difficulty": "Beginner", "question": "What is the difference between the JDK, JRE and JVM?" }, { "category": "Java", "difficulty": "Beginner", "question": "What is the difference between a primitive type and a reference type?" }, { "category": "Java", "difficulty": "Beginner", "question": "What is the purpose of a constructor in Java?" }, { "category": "Java", "difficulty": "Intermediate", "question": "Explain method overloading and method overriding." }, { "category": "Java", "difficulty": "Intermediate", "question": "What is the difference between an interface and an abstract class?" }, { "category": "Java", "difficulty": "Intermediate", "question": "How does exception handling work in Java?" }, { "category": "Java", "difficulty": "Advanced", "question": "How do HashMap and HashSet use hashing, and how do they differ?" }, { "category": "OOP", "difficulty": "Beginner", "question": "What are the four main principles of object-oriented programming?" }, { "category": "OOP", "difficulty": "Beginner", "question": "What is the difference between a class and an object?" }, { "category": "OOP", "difficulty": "Intermediate", "question": "Explain encapsulation with a practical example." }, { "category": "OOP", "difficulty": "Intermediate", "question": "What is inheritance, and when might composition be preferable?" }, { "category": "OOP", "difficulty": "Intermediate", "question": "Explain polymorphism with an example." }, { "category": "OOP", "difficulty": "Advanced", "question": "How would you design classes for a library management system?" }, { "category": "DSA", "difficulty": "Beginner", "question": "What is the difference between an array and a linked list?" }, { "category": "DSA", "difficulty": "Beginner", "question": "Explain how a stack works and give one use case." }, { "category": "DSA", "difficulty": "Beginner", "question": "Explain how a queue works and give one use case." }, { "category": "DSA", "difficulty": "Intermediate", "question": "What is the time complexity of accessing an array element by index?" }, { "category": "DSA", "difficulty": "Intermediate", "question": "How can you detect a cycle in a linked list?" }, { "category": "DSA", "difficulty": "Intermediate", "question": "What is recursion, and why is a base case needed?" }, { "category": "DSA", "difficulty": "Advanced", "question": "When would you use a hash map instead of sorting an array?" }, { "category": "Searching and Sorting", "difficulty": "Beginner", "question": "How does linear search work?" }, { "category": "Searching and Sorting", "difficulty": "Beginner", "question": "What condition is required before using binary search?" }, { "category": "Searching and Sorting", "difficulty": "Intermediate", "question": "Compare linear search and binary search time complexity." }, { "category": "Searching and Sorting", "difficulty": "Intermediate", "question": "Explain the main idea behind merge sort." }, { "category": "Searching and Sorting", "difficulty": "Intermediate", "question": "How does quicksort use a pivot?" }, { "category": "Searching and Sorting", "difficulty": "Advanced", "question": "What are the best, average and worst-case complexities of quicksort?" }, { "category": "DBMS", "difficulty": "Beginner", "question": "What is a database management system?" }, { "category": "DBMS", "difficulty": "Beginner", "question": "What is the difference between a primary key and a foreign key?" }, { "category": "DBMS", "difficulty": "Intermediate", "question": "Why is database normalization used?" }, { "category": "DBMS", "difficulty": "Intermediate", "question": "Differentiate DELETE, TRUNCATE and DROP." }, { "category": "DBMS", "difficulty": "Intermediate", "question": "What are the ACID properties of a transaction?" }, { "category": "DBMS", "difficulty": "Advanced", "question": "What is a database index, and what trade-offs does it introduce?" }, { "category": "HTML and CSS", "difficulty": "Beginner", "question": "What is semantic HTML, and why is it useful?" }, { "category": "HTML and CSS", "difficulty": "Beginner", "question": "What is the difference between class and id selectors?" }, { "category": "HTML and CSS", "difficulty": "Beginner", "question": "Explain the CSS box model." }, { "category": "HTML and CSS", "difficulty": "Intermediate", "question": "Compare Flexbox and CSS Grid." }, { "category": "HTML and CSS", "difficulty": "Intermediate", "question": "How do media queries create responsive layouts?" }, { "category": "HTML and CSS", "difficulty": "Advanced", "question": "How would you debug a layout that breaks at one viewport width?" }, { "category": "JavaScript", "difficulty": "Beginner", "question": "What is the difference between let, const and var?" }, { "category": "JavaScript", "difficulty": "Beginner", "question": "What is the difference between == and ===?" }, { "category": "JavaScript", "difficulty": "Intermediate", "question": "What is the DOM, and how can JavaScript update it?" }, { "category": "JavaScript", "difficulty": "Intermediate", "question": "What are promises, and how does async/await work?" }, { "category": "JavaScript", "difficulty": "Intermediate", "question": "What is event bubbling?" }, { "category": "JavaScript", "difficulty": "Advanced", "question": "Explain closures and give a practical use case." }, { "category": "Programming fundamentals", "difficulty": "Beginner", "question": "What is an algorithm, and what makes one effective?" }, { "category": "Programming fundamentals", "difficulty": "Beginner", "question": "What is the difference between a compiler and an interpreter?" }, { "category": "Programming fundamentals", "difficulty": "Intermediate", "question": "What is Big O notation used for?" }, { "category": "Programming fundamentals", "difficulty": "Intermediate", "question": "How would you test a function that receives empty input?" }, { "category": "Programming fundamentals", "difficulty": "Advanced", "question": "How would you investigate code that works locally but fails in production?" }, { "category": "Programming fundamentals", "difficulty": "Advanced", "question": "What is the difference between concurrency and parallelism?" }] };
questionBank.behavioral = questionBank.behavioral.slice(0, 15);
questionBank.technical = questionBank.technical.slice(0, 15);
const STAGES = ["Interested", "Applied", "Interview", "Offer"];
let state = { profile: { name: "", email: "", education: "", grad: "", interest: "Software Development", level: "Student / Fresher", projects: "", skills: [...defaultSkills], resume: "" }, apps: [], qIndex: 0, questionSet: [], saved: [], road: {}, scores: [], theme: "dark", itype: "behavioral" };
let savedOnly = false;
let roadmapProgressChart;
let roadmapHoursChart;

function updateRoadmapCharts(done, total, phases = []) {
  const progressCanvas = $("roadmapProgressChart");
  const hoursCanvas = $("roadmapHoursChart");

  if (!progressCanvas || !window.Chart) return;

  const progressValues = total ? [done, total - done] : [0, 1];

  if (!roadmapProgressChart) {
    roadmapProgressChart = new Chart(progressCanvas, {
      type: "doughnut",
      data: {
        labels: ["Completed", "Remaining"],
        datasets: [{
          data: progressValues,
          backgroundColor: ["#16856B", "#E7EBE8"],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        plugins: { legend: { position: "bottom" } }
      }
    });
  } else {
    roadmapProgressChart.data.datasets[0].data = progressValues;
    roadmapProgressChart.update();
  }

  const hours = phases.map(phase => Number(phase.estimatedHours) || 0);
  const hasHours = hours.some(value => value > 0);
  $("roadmapHoursCard").hidden = !hasHours;

  if (!hasHours || !hoursCanvas) return;

  const labels = phases.map(phase => phase.title);

  if (!roadmapHoursChart) {
    roadmapHoursChart = new Chart(hoursCanvas, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Estimated hours",
          data: hours,
          backgroundColor: "#16856B",
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } }
      }
    });
  } else {
    roadmapHoursChart.data.labels = labels;
    roadmapHoursChart.data.datasets[0].data = hours;
    roadmapHoursChart.update();
  }
}
function save() { try { localStorage.setItem("careerpilot-v1", JSON.stringify(state)) } catch (e) { } }
function load() { try { let s = JSON.parse(localStorage.getItem("careerpilot-v1")); if (s) state = { ...state, ...s, profile: { ...state.profile, ...s.profile } } } catch (e) { } }
function toast(msg, type) { let t = document.createElement("div"); t.className = "toast" + (type === "error" ? " err" : ""); t.innerHTML = ic(type === "error" ? "alert" : "check") + `<span>${esc(msg)}</span>`; $("toasts").appendChild(t); setTimeout(() => t.remove(), 2800) }
function toggleNav(f) { document.body.classList.toggle("nav-open", f) }
function applyTheme() { document.documentElement.dataset.theme = state.theme; $("themeBtn").innerHTML = ic(state.theme === "dark" ? "sun" : "moon") }
function toggleTheme() { state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); save() }
const titles = {
    overview: ["Welcome back!", "Your career progress at a glance."], profile: ["Build your candidate profile", "The better CareerPilot understands you, the more relevant your plan becomes."],
    savedProfile: ["Saved Profile", "Review and update your saved career information."], opportunities: ["Find your next opportunity", "Explore roles, compare requirements and prepare your application."], roadmap: ["Your skill roadmap", "Turn skill gaps into a practical learning plan."], interview: ["Practise with confidence", "Build interview confidence through focused practice."], applications: ["Your application pipeline", "Track applications and stay on top of next steps."]
};
function navigate(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active")); $(page).classList.add("active");
    document.querySelectorAll(".nav button").forEach(b => b.classList.toggle("active", b.dataset.page === page));
    $("pageTitle").textContent = titles[page][0]; $("pageSub").textContent = titles[page][1];
    if (page === "applications") renderApps(); if (page === "roadmap") renderRoadmap(); if (page === "opportunities") renderJobs(); if (page === "savedProfile") renderSavedProfile();
    toggleNav(false); window.scrollTo(0, 0)
}
document.querySelectorAll(".nav button").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
const haveSkills = () => state.profile.skills.map(x => x.toLowerCase());
function match(job) { let sk = haveSkills(); return Math.round(job.skills.filter(s => sk.includes(s.toLowerCase())).length / job.skills.length * 100) }
function renderJobCard(j) {
    let m = match(j), sv = state.saved.includes(j.id), sk = haveSkills(), gaps = j.skills.filter(s => !sk.includes(s.toLowerCase())).length, tracked = state.apps.some(a => a.jobId === j.id);
    return `<article class="job"><div class="lg">${esc(j.company[0])}</div><div class="job-main"><div class="job-top"><div><h4>${esc(j.title)}</h4><div class="muted sm">${esc(j.company)}</div></div><div class="match" title="Skill match"><span><i style="width:${m}%"></i></span>${m}% match</div></div>
  <div class="meta"><span>${ic("pin")}${esc(j.location)}</span><span>${ic("briefcase")}${esc(j.mode)} · ${esc(j.type)}</span>${j.salary ? `<span>${esc(j.salary)}</span>` : ""}<span>${gaps} skill gap${gaps === 1 ? "" : "s"}</span></div>
  <p>${esc(j.about)}</p><div class="tags">${j.skills.map(s => `<span class="tag ${sk.includes(s.toLowerCase()) ? "have" : ""}">${esc(s)}</span>`).join("")}</div>
  <div class="job-actions"><button class="btn small" onclick="draftFor(${j.id})">Apply Now</button><button class="btn secondary small ${sv ? "saved" : ""}" aria-pressed="${sv}" onclick="toggleSave(${j.id})">${ic("bookmark")}${sv ? "Saved" : "Save Job"}</button><button class="btn ghost small" ${tracked ? "disabled" : ""} onclick="trackJob(${j.id})">${tracked ? "Tracking" : "Track role"}</button></div></div></article>`
}
function toggleSave(id) { let i = state.saved.indexOf(id); if (i > -1) { state.saved.splice(i, 1); toast("Removed from saved jobs") } else { state.saved.push(id); toast("Job saved") } save(); refresh() }
function setSavedOnly(v) { savedOnly = v; $("tabAll").classList.toggle("on", !v); $("tabSaved").classList.toggle("on", v); renderJobs() }
function renderJobs() {
    let q = ($("jobSearch").value || "").toLowerCase(), type = $("jobType").value, loc = $("jobLoc").value, sk = $("jobSkill").value;
    let list = jobs.filter(j => (type === "All opportunities" || j.type === type) && (loc === "All locations" || j.location === loc || j.mode === loc) && (sk === "All skills" || j.skills.includes(sk)) && (!savedOnly || state.saved.includes(j.id)) && [j.title, j.company, ...j.skills].join(" ").toLowerCase().includes(q)).sort((a, b) => match(b) - match(a));
    $("jobCount").textContent = list.length + " role" + (list.length === 1 ? "" : "s");
    $("jobList").innerHTML = list.length ? list.map(renderJobCard).join("") : `<div class="empty"><div class="eic">${ic("search")}</div><b>${savedOnly ? "No saved jobs yet" : "No matching roles"}</b>${savedOnly ? "Use Save Job on any role to keep it here." : "Try a different search or clear a filter."}</div>`;
    let n = state.saved.length; $("savedBadge").style.display = n ? "" : "none"; $("savedBadge").textContent = n
}
function initFilters() {
    let locs = [...new Set(jobs.map(j => j.location))], skills = [...new Set(jobs.flatMap(j => j.skills))].sort();
    $("jobLoc").innerHTML = ["All locations", ...locs, "Remote"].map(x => `<option>${esc(x)}</option>`).join("");
    $("jobSkill").innerHTML = ["All skills", ...skills].map(x => `<option>${esc(x)}</option>`).join("")
}
const roadKey = i => state.profile.interest + ":" + i;
const roadSt = i => ({ d: "done", p: "prog" }[state.road[roadKey(i)]] || "up");
function profileChecks() { let p = state.profile; return [["Add your name", !!p.name.trim()], ["Add your email", !!p.email.trim()], ["Add education", !!p.education.trim()], ["Add graduation year", !!p.grad.trim()], ["Describe your projects", !!p.projects.trim()], ["Add at least one skill", p.skills.length > 0], ["Attach a resume", !!p.resume]] }
function resumeScore() { let p = state.profile, pr = p.projects.split("\n").filter(x => x.trim()).length; return Math.min(100, (p.resume ? 30 : 0) + Math.min(p.skills.length, 5) * 4 + Math.min(pr, 2) * 12 + (p.education.trim() ? 15 : 0) + (p.name.trim() && p.email.trim() ? 11 : 0)) }
function renderStats() {
    let p = state.profile, ck = profileChecks(), pct = Math.round(ck.filter(c => c[1]).length / ck.length * 100), steps = paths[p.interest] || [];
    let sent = state.apps.filter(a => a.status !== "Interested").length, gaps = steps.filter((_, i) => roadSt(i) !== "done").length, matched = jobs.filter(j => match(j) >= 50).length;
    $("profileStat").textContent = pct + "%"; $("jobsStat").textContent = matched; $("gapsStat").textContent = gaps; $("appsStat").textContent = sent;
    let ini = ((p.name || "").trim()[0] || "U").toUpperCase();["avatar", "sideAvatar"].forEach(id => $(id).textContent = ini);
    $("sideName").textContent = p.name || "Your profile"; $("sideRole").textContent = p.interest;
    $("pcPct").textContent = pct + "%"; $("pcBar").style.width = pct + "%";
    $("pcList").innerHTML = ck.map(c => `<li class="${c[1] ? "ok" : ""}"><span class="ck">${ic("check")}</span>${c[0]}</li>`).join("");
    let rs = resumeScore(); $("rsPct").textContent = rs + "/100"; $("rsBar").style.width = rs + "%";
    let lab = rs >= 75 ? ["Strong", ""] : rs >= 45 ? ["Fair", "amber"] : ["Weak", "red"]; $("rsLabel").textContent = lab[0]; $("rsLabel").className = "pill " + lab[1];
    $("rsTip").textContent = !p.resume ? "Attach a resume to raise your score." : p.skills.length < 5 ? "Add more skills to reach 5 or more." : !p.projects.trim() ? "Describe at least two projects." : "Your resume details look solid."
}
function renderAnalytics() {
    let steps = paths[state.profile.interest] || [], done = steps.filter((_, i) => roadSt(i) === "done").length, rp = steps.length ? Math.round(done / steps.length * 100) : 0;
    let sc = state.scores, avg = sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : 0, ap = state.apps.length;
    let row = (l, v, t, c) => `<div class="gap"><div class="r"><span>${l}</span><span class="muted">${t}</span></div><div class="bar ${c || ""}"><i style="width:${v}%"></i></div></div>`;
    $("analytics").innerHTML = row("Roadmap", rp, `${done} of ${steps.length} completed`) + row("Interview practice", avg, sc.length ? `${avg}/100 average` : "No answers yet", "amber") + row("Pipeline", ap ? Math.round(state.apps.filter(a => a.status !== "Interested").length / ap * 100) : 0, `${ap} tracked`)
}
function renderHome() {
    $("homeJobs").innerHTML = jobs.slice().sort((a, b) => match(b) - match(a)).slice(0, 2).map(renderJobCard).join("");
    let steps = paths[state.profile.interest] || paths["Software Development"];
    let next = steps.map((s, i) => [s, i]).filter(x => roadSt(x[1]) !== "done").slice(0, 3);
    $("homeRoadSub").textContent = state.profile.interest;
    $("homeRoadmap").innerHTML = next.length ? next.map(([s, i]) => `<div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--bd)"><span class="dot" style="width:28px;height:28px;font-size:12px">${i + 1}</span><div style="flex:1"><b style="font-size:14px;font-weight:600">${esc(s)}</b><div class="muted sm">${roadSt(i) === "prog" ? "In progress" : "Upcoming"}</div></div></div>`).join("") : `<div class="empty"><div class="eic">${ic("check")}</div><b>Roadmap complete</b>Pick a new career interest in your profile.</div>`
}
function renderRoadmap() {
    if (state.generatedRoadmap) { renderGeneratedRoadmap(); return }
    let steps = paths[state.profile.interest] || paths["Software Development"], done = steps.filter((_, i) => roadSt(i) === "done").length;
    $("roadBar").style.width = Math.round(done / steps.length * 100) + "%"; $("roadPill").textContent = done + " of " + steps.length + " completed";
    let lab = { done: ["Completed", ""], prog: ["In progress", "amber"], up: ["Upcoming", "grey"] };
    $("roadmapList").innerHTML = steps.map((s, i) => {
        let st = roadSt(i), l = lab[st];
        return `<div class="step ${st === "done" ? "d" : st === "prog" ? "p" : ""}"><div class="dot">${st === "done" ? ic("check") : i + 1}</div><div class="body"><div class="row"><b>${esc(s)}</b><span class="pill ${l[1]}">${l[0]}</span></div><p>${stepDesc[i]}</p>
    <div class="bar ${st === "prog" ? "amber" : ""}"><i style="width:${st === "done" ? 100 : st === "prog" ? 50 : 0}%"></i></div>
    <div class="acts">${st === "up" ? `<button class="btn small" onclick="setRoad(${i},'p')">Start learning</button>` : ""}${st === "prog" ? `<a class="btn small" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent("learn " + s)}">Continue Learning</a><button class="btn secondary small" onclick="setRoad(${i},'d')">Mark complete</button>` : ""}${st === "done" ? `<button class="btn ghost small" onclick="setRoad(${i},'')">Reopen</button>` : ""}</div></div></div>`
    }).join("");
    $("gapSnapshot").innerHTML = steps.map((s, i) => {
        let has = state.profile.skills.some(x => x.toLowerCase() === s.toLowerCase()) || roadSt(i) === "done";
        return `<div class="gap"><div class="r"><span>${esc(s)}</span><span style="color:${has ? "var(--acc)" : "#B07619"};font-weight:500">${has ? "In profile" : "To develop"}</span></div><div class="bar ${has ? "" : "amber"}"><i style="width:${has ? 100 : 18}%"></i></div></div>`
    }).join("");
    let cur = steps.find((_, i) => roadSt(i) !== "done") || steps[0]; $("resSub").textContent = "Search for: " + cur;
    $("resList").innerHTML = [["YouTube tutorials", "https://www.youtube.com/results?search_query="], ["Open-source projects on GitHub", "https://github.com/search?type=repositories&q="], ["Articles and guides", "https://www.google.com/search?q="]].map(r => `<a href="${r[1] + encodeURIComponent(cur)}" target="_blank" rel="noopener">${r[0]}${ic("ext")}</a>`).join("")
}
function setRoad(i, v) { let k = roadKey(i); if (v) state.road[k] = v; else delete state.road[k]; save(); refresh(); toast(v === "d" ? "Milestone completed" : v === "p" ? "Milestone started" : "Milestone reopened") }
function renderSkills() { $("skillList").innerHTML = state.profile.skills.map((s, i) => `<span class="chip">${esc(s)}<button aria-label="Remove ${esc(s)}" onclick="removeSkill(${i})">${ic("x")}</button></span>`).join("") }
function addSkill() {
    let el = $("skillInput"), s = el.value.trim(); if (!s) { toast("Type a skill before adding it", "error"); return }
    if (!state.profile.skills.some(x => x.toLowerCase() === s.toLowerCase())) state.profile.skills.push(s); else toast("Skill already added", "error");
    el.value = ""; renderSkills(); save(); refresh()
}
function removeSkill(i) { state.profile.skills.splice(i, 1); renderSkills(); save(); refresh() }
function saveProfile() {
    let p = state.profile, em = $("email").value.trim();
    if (em && !/^\S+@\S+\.\S+$/.test(em)) { toast("Enter a valid email address", "error"); return }
    ["name", "email", "education", "grad", "interest", "level", "projects"].forEach(k => p[k] = $(k).value);
    save(); refresh(); toast("Profile saved successfully")
}
function fillProfile() {
    Object.keys(state.profile).forEach(k => { let el = $(k); if (el && k !== "skills" && k !== "resume") el.value = state.profile[k] || "" }); renderSkills();
    $("resumeStatus").textContent = state.profile.resume ? "Resume attached: " + state.profile.resume : "Upload a resume to attach it to your local profile."
}
$("resume").addEventListener("change", e => {
    let f = e.target.files[0]; if (!f) return; state.profile.resume = f.name;
    $("resumeStatus").textContent = "Selected: " + f.name + " (file name saved; automatic parsing is not enabled in this demo)."; save(); refresh(); toast("Resume attached")
});
$("interest").addEventListener("change", () => { state.profile.interest = $("interest").value; save(); refresh() });
function refresh() { renderStats(); renderHome(); renderJobs(); renderRoadmap(); renderApps(); renderAnalytics(); renderInterviewSide() }

function renderSavedProfile() {
    const p = state.profile, rows = [
        ["Full name", p.name], ["Email", p.email], ["Education / course", p.education],
        ["Graduation year", p.grad], ["Career interest", p.interest], ["Experience level", p.level],
        ["Projects & experience", p.projects], ["Technical skills", (p.skills || []).join(", ")],
        ["Resume", p.resume || "Not attached"]
    ];
    $("savedProfileContent").innerHTML = `<div class="profile-view">${rows.map(([k, v]) => `<div class="profile-item"><label>${esc(k)}</label><strong>${esc(v || "Not provided")}</strong></div>`).join("")}</div>`;
}
function editSavedProfile() { navigate("profile"); fillProfile() }
async function generateRoadmap() {
  const status = document.getElementById("roadGenStatus");
  const output = document.getElementById("roadmapList");

  status.textContent = "Generating with Gemini…";

  const payload = {
    goal: document.getElementById("roadGoal").value,
    experience: document.getElementById("roadExperience").value,
    dailyTime: document.getElementById("roadTime").value,
    duration: document.getElementById("roadDuration").value,
    currentSkills: document.getElementById("roadCurrent").value,
    improve: document.getElementById("roadImprove").value
  };

  try {
    const response = await fetch("/api/roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");

    state.generatedRoadmap = data.roadmap;
state.generatedRoadmapGoal = payload.goal;
save();
renderGeneratedRoadmap();
    status.textContent = "Roadmap generated.";
  } catch (error) {
    status.textContent = error.message;
  }
}
function renderGeneratedRoadmap() {
    const data = state.generatedRoadmap;
    const tasks = (data.phases || []).flatMap((phase, pi) => (phase.topics || []).map((topic, ti) => ({ phase, topic, pi, ti })));
    const done = tasks.filter(x => x.topic.completed).length, pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    updateRoadmapCharts(done, tasks.length, data.phases || []);
    $("roadBar").style.width = pct + "%"; $("roadPill").textContent = done + " of " + tasks.length + " completed";
    $("roadmapList").innerHTML = (data.phases || []).map((phase, pi) => `<div class="road-phase"><div class="sec-head"><div><h3>${esc(phase.title || "Learning phase " + (pi + 1))}</h3><div class="sub">${esc(phase.duration || "Duration not specified")}</div></div></div><p class="muted sm">${esc(phase.description || "")}</p>${(phase.topics || []).map((topic, ti) => `<div class="road-task"><input type="checkbox" ${topic.completed ? "checked" : ""} onchange="toggleGeneratedTask(${pi},${ti},this.checked)"><div><b>${esc(topic.title || "Topic")}</b><p class="muted sm">${esc(topic.explanation || "")}</p><p class="sm"><b>Time:</b> ${esc(topic.duration || "Not specified")}</p>${topic.assignment ? `<p class="sm"><b>Practice:</b> ${esc(topic.assignment)}</p>` : ""}${Array.isArray(topic.resources) ? topic.resources.map(r => `<a class="link" href="${esc(r.url || "#")}" target="_blank" rel="noopener">${esc(r.title || "Learning resource")} ↗</a>`).join(" · ") : ""}</div></div>`).join("")}</div>`).join("");
    $("gapSnapshot").innerHTML = `<p class="muted sm">Generated for: <b>${esc(state.generatedRoadmapGoal || "your career goal")}</b></p><p class="sm" style="margin-top:8px">${esc(data.weeklyGoal || "Follow the phases in order and complete each practice task.")}</p>`;
    $("resSub").textContent = "Resources included in your generated roadmap.";
    $("resList").innerHTML = (data.monthlyGoals || []).map(x => `<p class="sm" style="padding:8px 0;border-bottom:1px solid var(--bd)">${esc(x)}</p>`).join("") || "Your roadmap resources appear alongside each topic.";
}
function toggleGeneratedTask(pi, ti, checked) {
    state.generatedRoadmap.phases[pi].topics[ti].completed = checked; save(); renderGeneratedRoadmap();
}

function trackJob(id) {
    let j = jobs.find(x => x.id === id); if (state.apps.some(a => a.jobId === id)) { toast("This role is already in your tracker", "error"); return }
    state.apps.push({ role: j.title, company: j.company, status: "Interested", next: "Review role requirements", date: new Date().toLocaleDateString("en-IN"), jobId: id }); save(); refresh(); toast("Role added to your application tracker")
}
function draftFor(id) {
    let j = jobs.find(x => x.id === id), p = state.profile, gaps = j.skills.filter(s => !haveSkills().includes(s.toLowerCase()));
    $("draftText").value = `Subject: Application for ${j.title}\n\nDear ${j.company} Hiring Team,\n\nI am ${p.name || "[Your name]"}, a ${p.education || "student"} interested in the ${j.title} opportunity. I am excited by the chance to contribute to your team and grow through practical experience.\n\nMy current skills include ${p.skills.join(", ") || "[Add your skills]"}. ${p.projects ? "I have also worked on: " + p.projects.split("\n").filter(x => x.trim()).join("; ") + "." : "I am actively building projects to strengthen my practical experience."}\n\nI am currently developing my knowledge of ${gaps.slice(0, 3).join(", ") || "the role requirements"} and would welcome the opportunity to demonstrate my ability to learn and contribute.\n\nThank you for your time and consideration. I would be happy to share my resume and discuss my application.\n\nRegards,\n${p.name || "[Your name]"}\n${p.email || "[Your email]"}`;
    state.pendingJob = id; $("draftModal").classList.add("open")
}
function copyDraft() {
    if (!navigator.clipboard) { toast("Select and copy the draft manually", "error"); return }
    navigator.clipboard.writeText($("draftText").value).then(() => toast("Draft copied")).catch(() => toast("Select and copy the draft manually", "error"))
}
function approveDraft() {
    let j = jobs.find(x => x.id === state.pendingJob); if (!j) return;
    if (!state.apps.some(a => a.jobId === j.id)) state.apps.push({ role: j.title, company: j.company, status: "Interested", next: "Review and submit application yourself", date: new Date().toLocaleDateString("en-IN"), jobId: j.id });
    save(); refresh(); closeModal("draftModal"); navigate("applications"); toast("Draft approved and role added to tracker")
}
function openAddApplication() { $("appModal").classList.add("open") }
function addApplication() {
    let role = $("appRole").value.trim(), company = $("appCompany").value.trim(); if (!role || !company) { toast("Enter both role and company", "error"); return }
    state.apps.push({ role, company, status: $("appStatus").value, next: $("appNext").value || "Decide next step", date: new Date().toLocaleDateString("en-IN") });
    ["appRole", "appCompany", "appNext"].forEach(i => $(i).value = ""); save(); refresh(); closeModal("appModal"); toast("Application saved")
}
function renderApps() {
    let a = state.apps, cnt = s => a.filter(x => x.status === s).length;
    $("appKpis").innerHTML = [["Tracked", a.length, "clip"], ["Applied", cnt("Applied"), "send"], ["Interviews", cnt("Interview"), "mic"], ["Offers", cnt("Offer"), "check"]].map(k => `<div class="card stat"><div class="top"><span class="si">${ic(k[2])}</span>${k[0]}</div><div class="num" style="margin-bottom:0">${k[1]}</div></div>`).join("");
    $("applicationRows").innerHTML = a.map((x, i) => {
        let rej = x.status === "Rejected", idx = STAGES.indexOf(x.status);
        return `<div class="app-card"><div class="app-top"><div class="lg">${esc(x.company[0] || "?")}</div><div class="info"><h4>${esc(x.role)}</h4><div class="muted sm">${esc(x.company)} · Added ${esc(x.date)}</div><div class="sm" style="margin-top:4px"><span class="muted">Next:</span> ${esc(x.next)}</div></div>
    <select class="sel" aria-label="Status for ${esc(x.role)}" onchange="changeStatus(${i},this.value)">${["Interested", "Applied", "Interview", "Offer", "Rejected"].map(s => `<option ${x.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
    <button class="btn ghost small danger" aria-label="Remove ${esc(x.role)}" onclick="deleteApp(${i})">${ic("trash")}Remove</button></div>
    <div class="trk ${rej ? "rej" : ""}">${STAGES.map((s, k) => `<div class="${rej ? (k === 0 ? "on" : "") : k <= idx ? "on" : ""}"><i></i>${s}</div>`).join("")}</div>${rej ? `<div style="margin-top:10px"><span class="pill red">Rejected</span></div>` : ""}</div>`
    }).join("");
    $("noApps").style.display = a.length ? "none" : "flex"
}
function changeStatus(i, s) { state.apps[i].status = s; save(); refresh(); toast("Application status updated") }
function deleteApp(i) { state.apps.splice(i, 1); save(); refresh(); toast("Application removed") }
function closeModal(id) { $(id).classList.remove("open") }
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal("draftModal"); closeModal("appModal"); toggleNav(false) } });
document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.classList.remove("open") }));

let interviewFiltered = [];
function currentQuestion() { return interviewFiltered[state.qIndex] || questionBank[state.itype][0] }
function applyQuestionFilters() {
    const category = $("questionCategory").value, difficulty = $("questionDifficulty").value;
    interviewFiltered = questionBank[state.itype].filter(q => (category === "all" || q.category === category) && (difficulty === "all" || q.difficulty === difficulty));
    state.qIndex = 0; showQuestion();
}
function showQuestion() {
    const all = questionBank[state.itype];
    const categorySelect = $("questionCategory"), difficultySelect = $("questionDifficulty");
    const previousCategory = categorySelect.value || "all";
    const cats = [...new Set(all.map(q => q.category))];
    categorySelect.innerHTML = '<option value="all">All topics</option>' + cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    categorySelect.value = cats.includes(previousCategory) ? previousCategory : "all";
    interviewFiltered = all.filter(q => (categorySelect.value === "all" || categorySelect.value === q.category) && (difficultySelect.value === "all" || difficultySelect.value === q.difficulty));
    if (!interviewFiltered.length) {
        interviewFiltered = all;
        categorySelect.value = "all";
        difficultySelect.value = "all";
    }
    state.qIndex = Math.max(0, Math.min(state.qIndex, interviewFiltered.length - 1));
    $("interviewType").value = state.itype;
    document.querySelectorAll("#typeSeg button").forEach(b => b.classList.toggle("on", b.dataset.t === state.itype));
    const q = currentQuestion(), key = state.itype + ":" + q.question;
    $("question").textContent = q.question;
    $("qNum").textContent = `Question ${state.qIndex + 1} of ${interviewFiltered.length} · ${q.category} · ${q.difficulty}`;
    $("answer").value = (state.interviewAnswers && state.interviewAnswers[key]) || "";
    $("feedback").innerHTML = "";
    renderInterviewSide();
}
function setType(t) { state.itype = t; state.qIndex = 0; $("questionCategory").value = "all"; $("questionDifficulty").value = "all"; save(); showQuestion() }
async function newQuestion() {
  saveCurrentAnswer();

  const type = state.itype;
  const category = $("questionCategory").value;
  const difficulty = $("questionDifficulty").value;
  const bank = questionBank[type];

  bank.splice(0, bank.length, ...bank.filter(q => !q.aiGenerated));

  try {
    const response = await fetch("/api/question", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, topic: category, difficulty })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "AI unavailable");

    const question = data.question;
    question.category = category === "all" ? question.category : category;
    question.difficulty = difficulty === "all" ? question.difficulty : difficulty;
    question.aiGenerated = true;

    bank.unshift(question);
    state.qIndex = 0;
    showQuestion();
    $("feedback").textContent = "AI-generated question.";
  } catch (error) {
    console.error("Using a manual backup question:", error);
    showQuestion();
    state.qIndex = Math.floor(Math.random() * interviewFiltered.length);
    showQuestion();
    $("feedback").textContent =
      "AI question unavailable right now. Showing a random backup question.";
  }
}
function moveQuestion(delta) { saveCurrentAnswer(); state.qIndex = (state.qIndex + delta + interviewFiltered.length) % interviewFiltered.length; showQuestion() }
function randomQuestion() { saveCurrentAnswer(); state.qIndex = Math.floor(Math.random() * interviewFiltered.length); showQuestion() }
function pickQuestion(i) { saveCurrentAnswer(); state.qIndex = i; showQuestion() }
function saveCurrentAnswer() {
    const q = currentQuestion(); if (!q) return;
    state.interviewAnswers = state.interviewAnswers || {};
    state.interviewAnswers[state.itype + ":" + q.question] = $("answer").value;
    save();
}
function renderInterviewSide() {
    const list = interviewFiltered.length ? interviewFiltered : questionBank[state.itype];
    $("qList").innerHTML = list.slice(0, 12).map((q, i) => `<button class="${i === state.qIndex ? "on" : ""}" onclick="pickQuestion(${i})"><b>${i + 1}</b><span>${esc(q.category)} · ${esc(q.question)}</span></button>`).join("");
    let sc = state.scores; $("kAtt").textContent = sc.length; $("kAvg").textContent = sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : "–"; $("kBest").textContent = sc.length ? Math.max(...sc) : "–";
    $("kNote").textContent = `30 manual backup questions: 15 behavioural and 15 technical. AI questions are generated when available; a random backup is used if AI is unavailable. ${Object.values(state.interviewAnswers || {}).filter(x => x.trim()).length} answers saved on this browser. Scores use the prototype's rule-based coaching checks.`;
}
    async function evaluateAnswer() {
    const question = document.getElementById("question").textContent;
    const answer = document.getElementById("answer").value;
    const type = document.getElementById("interviewType").value;
    const feedback = document.getElementById("feedback");

    if (!answer.trim()) {
        feedback.textContent = "Write an answer first.";
        return;
    }

    feedback.textContent = "Evaluating…";

    try {
        const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer, type })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Request failed");

        feedback.innerHTML = DOMPurify.sanitize(marked.parse(data.text));
    } catch (error) {
        feedback.textContent = error.message;
    }
    }
function init() {
    document.querySelectorAll("[data-i]").forEach(e => e.outerHTML = ic(e.dataset.i));
    load(); applyTheme(); initFilters();
    if (!questionBank[state.itype]) state.itype = "behavioral"; if (state.qIndex >= questionBank[state.itype].length) state.qIndex = 0;
    $("today").textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    fillProfile(); refresh(); showQuestion()
}
init();