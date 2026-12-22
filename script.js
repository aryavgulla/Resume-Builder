const nameInput = document.getElementById("full-name");

const previewName = document.getElementById("preview-name");

function connectField(inputId, previewId, placeholder) {

    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    input.addEventListener("input", function() {
        preview.textContent = input.value || placeholder;
    });
}

connectField("full-name", "preview-name", "Your Name");
connectField("email", "preview-email", "Email address");
connectField("phone", "preview-phone", "Phone number");
connectField("location", "preview-location", "Your Location");
connectField("linkedin", "preview-linkedin", "LinkedIn");
connectField("github", "preview-github", "GitHub");

const skillsInput = document.getElementById("skills")
const skillsPreview = document.getElementById("preview-skills")
console.log("Skills code reached");
skillsInput.addEventListener("input", function(){
    const skills = skillsInput.value.split(",");

    skillsPreview.textContent = "";
    skills.forEach(function(skill){
        skill = skill.trim();
        
        if (skill !== "") {
            const tag = document.createElement("span");
            tag.classList.add("skill-tag");
            tag.textContent = skill;
            skillsPreview.appendChild(tag);
        }

    });

    if (skillsPreview.children.length === 0){
        skillsPreview.textContent = "Your skills will appear here. ";
    }
});

console.log(skillsInput);
console.log(skillsPreview);

const educationFields = document.getElementById("education-fields");
const educationPreview = document.getElementById("preview-education");

function updateEducation() {
    educationPreview.textContent = "";

    const entries = educationFields.querySelectorAll(".entry");

    entries.forEach(function(entry) {
        const inputs = entry.querySelectorAll("input");

        const institution = inputs[0].value;
        const degree = inputs[1].value;
        const startYear = inputs[2].value;
        const endYear = inputs[3].value;

        if (institution || degree || startYear || endYear) {
            const item = document.createElement("div");
            item.classList.add("resume-entry");

            const heading = document.createElement("h3");
            heading.textContent = institution;

            const details = document.createElement("p");
            details.textContent = degree;

            const duration = document.createElement("p");
            duration.classList.add("entry-duration");
            duration.textContent = [startYear, endYear]
                .filter(Boolean).join(" – ");

            item.appendChild(heading);
            item.appendChild(details);
            item.appendChild(duration);

            educationPreview.appendChild(item);
        }
    });

    if (educationPreview.children.length === 0) {
        educationPreview.textContent = "Your education details will appear here.";
    }
}

educationFields.addEventListener("input", updateEducation);

const addEducationBtn = document.getElementById("add-education");

addEducationBtn.addEventListener("click", function() {

    const newEntry = educationFields.querySelector(".entry").cloneNode(true);

    newEntry.querySelectorAll("input").forEach(function(input) {
        input.value = "";
    });

    educationFields.appendChild(newEntry);

    updateEducation();
});

const removeEducationBtn = document.getElementById("remove-education");

removeEducationBtn.addEventListener("click", function() {

    const entries = educationFields.querySelectorAll(".entry");
    const lastEntry = entries[entries.length - 1];

    if (entries.length > 1) {
        lastEntry.remove();
    } else {
        lastEntry.querySelectorAll("input").forEach(function(input) {
            input.value = "";
        });
    }

    updateEducation();
});

const experienceFields = document.getElementById("experience-fields");
const experiencePreview = document.getElementById("preview-experience");

function updateExperience() {
    experiencePreview.textContent = "";

    const entries = experienceFields.querySelectorAll(".entry");

    entries.forEach(function(entry) {
        const inputs = entry.querySelectorAll("input");

        const title = inputs[0].value;
        const company = inputs[1].value;
        const duration = inputs[2].value;
        const description = entry.querySelector("textarea").value;

        if (title || company || duration || description) {
            const item = document.createElement("div");
            item.classList.add("resume-entry");

            const heading = document.createElement("h3");
            heading.textContent = title;

            const details = document.createElement("p");
            details.textContent = company;

            const period = document.createElement("p");
            period.classList.add("entry-duration");
            period.textContent = duration;

            const responsibilities = document.createElement("p");
            responsibilities.textContent = description;

            item.appendChild(heading);
            item.appendChild(details);
            item.appendChild(period);
            item.appendChild(responsibilities);

            experiencePreview.appendChild(item);
        }
    });

    if (experiencePreview.children.length === 0) {
        experiencePreview.textContent = "Your experience will appear here.";
    }
}

experienceFields.addEventListener("input", updateExperience);

document.getElementById("add-experience").addEventListener("click", function() {

    const newEntry = experienceFields.querySelector(".entry").cloneNode(true);

    newEntry.querySelectorAll("input, textarea").forEach(function(field) {
        field.value = "";
    });

    experienceFields.appendChild(newEntry);
    updateExperience();
});

document.getElementById("remove-experience").addEventListener("click", function() {

    const entries = experienceFields.querySelectorAll(".entry");
    const lastEntry = entries[entries.length - 1];

    if (entries.length > 1) {
        lastEntry.remove();
    } else {
        lastEntry.querySelectorAll("input, textarea").forEach(function(field) {
            field.value = "";
        });
    }

    updateExperience();
});

const projectFields = document.getElementById("project-fields");
const projectPreview = document.getElementById("preview-projects");

function updateProjects() {
    projectPreview.textContent = "";

    const entries = projectFields.querySelectorAll(".entry");

    entries.forEach(function(entry) {

        const name = entry.querySelector("input").value;
        const description = entry.querySelector("textarea").value;

        if (name || description) {
            const item = document.createElement("div");
            item.classList.add("resume-entry");

            const heading = document.createElement("h3");
            heading.textContent = name;

            const details = document.createElement("p");
            details.textContent = description;

            item.appendChild(heading);
            item.appendChild(details);

            projectPreview.appendChild(item);
        }
    });

    if (projectPreview.children.length === 0) {
        projectPreview.textContent = "Your projects will appear here.";
    }
}

projectFields.addEventListener("input", updateProjects);

document.getElementById("add-project").addEventListener("click", function() {

    const newEntry = projectFields.querySelector(".entry").cloneNode(true);

    newEntry.querySelectorAll("input, textarea").forEach(function(field) {
        field.value = "";
    });

    projectFields.appendChild(newEntry);
    updateProjects();
});

document.getElementById("remove-project").addEventListener("click", function() {

    const entries = projectFields.querySelectorAll(".entry");
    const lastEntry = entries[entries.length - 1];

    if (entries.length > 1) {
        lastEntry.remove();
    } else {
        lastEntry.querySelectorAll("input, textarea").forEach(function(field) {
            field.value = "";
        });
    }

    updateProjects();
});

const resumePreview = document.getElementById("resume-preview");
const accentColor = document.getElementById("accent-color");

accentColor.addEventListener("input", function() {
    resumePreview.style.setProperty("--accent-color", accentColor.value);
});

const fontSelect = document.getElementById("font-select");

fontSelect.addEventListener("change", function() {
    resumePreview.style.fontFamily = fontSelect.value;
});

const templateButtons = document.querySelectorAll(".template-controls button");

templateButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        templateButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (index === 1) {
            resumePreview.classList.add("template-2");
        } else {
            resumePreview.classList.remove("template-2");
        }
    });
});

function getEntryData(container) {
    return Array.from(container.querySelectorAll(".entry")).map(function(entry) {
        return Array.from(entry.querySelectorAll("input, textarea")).map(function(field) {
            return field.value;
        });
    });
}

function saveData() {
    const data = {
        name: document.getElementById("full-name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        location: document.getElementById("location").value,
        linkedin: document.getElementById("linkedin").value,
        github: document.getElementById("github").value,
        skills: skillsInput.value,

        education: getEntryData(educationFields),
        experience: getEntryData(experienceFields),
        projects: getEntryData(projectFields),

        font: fontSelect.value,
        color: accentColor.value,
        template: resumePreview.classList.contains("template-2") ? 1 : 0
    };

    localStorage.setItem("resumeData", JSON.stringify(data));
}

function restoreEntries(container, savedEntries) {

    if (!savedEntries || savedEntries.length === 0) return;

    const originalEntry = container.querySelector(".entry").cloneNode(true);

    container.textContent = "";

    savedEntries.forEach(function(values) {

        const entry = originalEntry.cloneNode(true);

        entry.querySelectorAll("input, textarea").forEach(function(field, index) {
            field.value = values[index] || "";
        });

        container.appendChild(entry);
    });
}

function loadData() {
    const saved = localStorage.getItem("resumeData");

    if (!saved) return;

    const data = JSON.parse(saved);

    const fields = {
        "full-name": data.name,
        "email": data.email,
        "phone": data.phone,
        "location": data.location,
        "linkedin": data.linkedin,
        "github": data.github,
        "skills": data.skills
    };

    Object.keys(fields).forEach(function(id) {
        const input = document.getElementById(id);
        input.value = fields[id] || "";
        input.dispatchEvent(new Event("input"));
    });

    restoreEntries(educationFields, data.education);
    restoreEntries(experienceFields, data.experience);
    restoreEntries(projectFields, data.projects);

    updateEducation();
    updateExperience();
    updateProjects();

    fontSelect.value = data.font || "Arial";
    accentColor.value = data.color || "#2457A7";

    resumePreview.style.fontFamily = fontSelect.value;
    resumePreview.style.setProperty("--accent-color", accentColor.value);

    templateButtons[data.template === 1 ? 1 : 0].click();
}

loadData();

document.addEventListener("input", saveData);
document.addEventListener("change", saveData);

document.querySelectorAll(".add-btn, .remove-btn, .template-controls button")
    .forEach(function(button) {
        button.addEventListener("click", saveData);
    });

document.getElementById("download-btn")
    .addEventListener("click", function() {
        window.print();
    });

function resizeResume() {
    const width = resumePreview.offsetWidth;
    resumePreview.style.minHeight = (width * 297 / 210) + "px";
}

const resumeObserver = new ResizeObserver(resizeResume);

resumeObserver.observe(resumePreview.parentElement);

resizeResume();

document.querySelector('.sidebar a[href="#download"]')
    .addEventListener("click", function(event) {
        event.preventDefault();
        window.print();
    });