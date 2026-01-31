let users = JSON.parse(localStorage.getItem("users")) || [];
let resumes = JSON.parse(localStorage.getItem("resumes")) || [];
let currentUser = null;

showSection("login");

/* ---------- SECTION CONTROL ---------- */
function showSection(name){
  document.querySelectorAll(".view-section")
  .forEach(sec => sec.style.display = "none");

  document.getElementById(name+"-section").style.display = "block";
}

/* ---------- SIGNUP ---------- */
document.getElementById("signup-form").addEventListener("submit",e=>{
  e.preventDefault();

  let user = {
    name: reg-name.value,
    email: reg-email.value,
    pass: reg-pass.value
  };

  users.push(user);
  localStorage.setItem("users",JSON.stringify(users));
  alert("Account created!");
  showSection("login");
});

/* ---------- LOGIN ---------- */
document.getElementById("login-form").addEventListener("submit",e=>{
  e.preventDefault();

  let user = users.find(u =>
    u.email === login-email.value &&
    u.pass === login-pass.value
  );

  if(!user){
    alert("Invalid login");
    return;
  }

  currentUser = user.email;
  showSection("dashboard");
  renderResumes();
});

/* ---------- DASHBOARD ---------- */
function renderResumes(){
  let list = document.getElementById("resume-list");
  list.innerHTML = "";

  resumes
  .filter(r => r.user === currentUser)
  .forEach((r,i)=>{
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card p-3 shadow" onclick="previewResume(${i})">
          <h5>${r.name}</h5>
          <p>${r.title}</p>
        </div>
      </div>
    `;
  });
}

function openForm(){
  document.getElementById("resume-form").reset();
  showSection("form");
}

/* ---------- SAVE RESUME ---------- */
document.getElementById("resume-form").addEventListener("submit",e=>{
  e.preventDefault();

  let resume = {
    user: currentUser,
    name: f-name.value,
    title: f-title.value,
    summary: f-summary.value,
    degree: f-degree.value,
    school: f-school.value,
    exp: f-exp.value,
    skills: f-skills.value,
    projects: f-projects.value,
    languages: f-languages.value,
    interests: f-interests.value
  };

  resumes.push(resume);
  localStorage.setItem("resumes",JSON.stringify(resumes));

  showSection("dashboard");
  renderResumes();
});

/* ---------- PREVIEW ---------- */
function previewResume(index){
  let r = resumes[index];
  let previewContent = document.getElementById("preview-content");
  previewcontent.innerHTML=  `
    <h1>${r.name}</h1>
    <h4>${r.title}</h4>
    <hr>

    <h5>Profile</h5>
    <p>${r.summary}</p>

    <h5>Education</h5>
    <p>${r.degree} - ${r.school}</p>

    <h5>Experience</h5>
    <p>${r.exp}</p>

    <h5>Skills</h5>
    <p>${r.skills}</p>

    <h5>Projects</h5>
    <p>${r.projects}</p>

    <h5>Languages</h5>
    <p>${r.languages}</p>

    <h5>Interests</h5>
    <p>${r.interests}</p>
  `;

  showSection("preview");
}
