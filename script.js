window.addEventListener("load", function () {
    alert("Welcome to my Web Page Project!");
});

const collegeButton = document.getElementById("collegeBtn");
collegeButton.addEventListener("click", function () {
    window.location.href = "https://www.ocmt.edu.om/";
});

const courses = {
    html: {
        title: "HTML Basics",
        duration: "4 weeks",
        description: "This course explains how to build the basic structure of a webpage using headings, paragraphs, links, images, sections, and forms.",
        topics: ["HTML document structure", "Headings and paragraphs", "Links and images", "Lists and forms"]
    },
    css: {
        title: "CSS Styling",
        duration: "4 weeks",
        description: "This course focuses on improving webpage appearance using colors, fonts, spacing, layout, hover effects, and responsive design.",
        topics: ["Selectors and properties", "Colors and fonts", "Flexbox and grid", "Responsive design"]
    },
    javascript: {
        title: "JavaScript",
        duration: "5 weeks",
        description: "This course teaches basic programming concepts used to make webpages interactive and dynamic.",
        topics: ["Variables and functions", "Events", "DOM manipulation", "Alerts and buttons"]
    },
    webdev: {
        title: "Web Development",
        duration: "6 weeks",
        description: "This course combines HTML, CSS, and JavaScript to develop complete and user-friendly websites.",
        topics: ["Planning a website", "Building page content", "Styling the layout", "Adding interactivity"]
    }
};

function showCourseDetails(courseKey) {
    const course = courses[courseKey];
    const detailsDiv = document.getElementById("courseDetails");

    detailsDiv.innerHTML = `
        <h3>${course.title}</h3>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p>${course.description}</p>
        <p><strong>Main Topics:</strong></p>
        <ul>
            ${course.topics.map(topic => `<li>${topic}</li>`).join("")}
        </ul>
    `;
}
