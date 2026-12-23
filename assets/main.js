// Terry Hsu Piano Academy
// Main website JavaScript

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // ==========================================
  // CONSULTATION FORM — SUPABASE
  // ==========================================

  const form = document.querySelector("#consultation-form");

  if (!form) return;

  // Create a message area beneath the form
  const messageArea = document.createElement("p");
  messageArea.id = "form-message";
  messageArea.setAttribute("role", "status");
  messageArea.style.marginTop = "16px";
  form.appendChild(messageArea);

  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Make sure Supabase is loaded
    if (!window.supabase || typeof supabaseClient === "undefined") {
      messageArea.textContent =
        "There was a connection problem. Please try again later.";
      return;
    }

    const submitButton = form.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";
    messageArea.textContent = "";

    // Read form information
    const data = new FormData(form);

    const studentName = data.get("Student name")?.trim();
    const parentName = data.get("Parent or guardian name")?.trim();
    const ageValue = data.get("Age");
    const email = data.get("Email address")?.trim();
    const phoneNumber = data.get("Phone number")?.trim();
    const experience = data.get("Current experience");
    const repertoire = data.get("Current repertoire")?.trim();
    const schedule = data.get("Schedule")?.trim();
    const additionalInfo = data.get("Additional information")?.trim();

    // Checkboxes can have multiple selections
    const goals = data.getAll("Goals");
    const lessonFormats = data.getAll("Preferred format");

    // Prepare the database record
    const consultationRequest = {
      student_name: studentName,
      parent_name: parentName || null,
      age: ageValue ? Number(ageValue) : null,
      email: email,
      phone_number: phoneNumber || null,
      experience: experience || null,
      repertoire: repertoire || null,
      goals: goals.length ? goals.join(", ") : null,
      lesson_format: lessonFormats.length
        ? lessonFormats.join(", ")
        : null,
      schedule: schedule || null,
      message: additionalInfo || null
    };

    try {

      // Save the consultation request to Supabase
      const { error } = await supabaseClient
        .from("consultation_requests")
        .insert([consultationRequest]);

      if (error) {
        throw error;
      }

      // Successful submission
      messageArea.textContent =
        "Thank you! Your consultation request has been received. We will be in touch soon.";

      messageArea.style.color = "green";

      form.reset();

    } catch (error) {

      console.error("Consultation submission error:", error);

      messageArea.textContent =
        "Sorry, something went wrong. Please try again or contact us directly.";

      messageArea.style.color = "red";

    } finally {

      submitButton.disabled = false;
      submitButton.textContent = "Request a Consultation";

    }

  });

});

/* =================================
   HERO IMAGE CAROUSEL
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(
        ".hero-carousel .carousel-image"
    );

    if (images.length < 2) return;

    let currentIndex = 0;

    setInterval(function () {

        images[currentIndex].classList.remove("active");

        currentIndex = (currentIndex + 1) % images.length;

        images[currentIndex].classList.add("active");

    }, 3000);

});
