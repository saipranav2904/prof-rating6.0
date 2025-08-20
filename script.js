const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxdDb9PrIc5QXjJAg3ChNRpFp65vPt-EeG6U10_1NWGaYUNKQZecd5HkgPgC2w7wREhsg/exec";

// Handle form submit
document.getElementById("reviewForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const professor = document.getElementById("professor").value;
  const course = document.getElementById("course").value;
  const rating = document.getElementById("rating").value;
  const gradingRating = document.getElementById("gradingRating").value;
  const feedback = document.getElementById("feedback").value;

  if (!professor || !course || !rating || !gradingRating) {
    alert("⚠️ Please fill all required fields!");
    return;
  }

  const data = {
    professor,
    course,
    rating,
    gradingRating,
    feedback
  };

  fetch(WEB_APP_URL, {
    method: "POST",
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(response => {
      if (response.result === "success") {
        alert("✅ Review submitted successfully!");
        document.getElementById("reviewForm").reset();
        loadReviews();
      } else {
        alert("❌ Failed to submit review.");
      }
    })
    .catch(err => console.error("Error submitting review:", err));
});

// Load reviews
function loadReviews() {
  fetch(WEB_APP_URL)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("reviewsContainer");
      container.innerHTML = "";

      if (!data || data.length === 0) {
        container.innerHTML = "<p>No reviews yet.</p>";
        return;
      }

      data.forEach(row => {
        const card = document.createElement("div");
        card.classList.add("review-card");

        card.innerHTML = `
          <h3>${row.professor} - ${row.course}</h3>
          <p><strong>Teaching Rating:</strong> ${row.rating}/10</p>
          <p><strong>Grading Rating:</strong> ${row.gradingRating}/10</p>
          <p><em>${row.feedback || "No feedback provided"}</em></p>
          <small>${row.timestamp}</small>
        `;

        container.appendChild(card);
      });
    })
    .catch(err => console.error("Error loading reviews:", err));
}

// Load reviews on page load
window.onload = loadReviews;
