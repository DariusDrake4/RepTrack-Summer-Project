alert("JavaScript is connected");
console.log("JS loaded");

const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");

workoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const exerciseName = workoutForm.exerciseName.value;
    const sets = workoutForm.sets.value;
    const reps = workoutForm.reps.value;
    const weight = workoutForm.weight.value;

    const workoutItem = document.createElement("p");
    workoutItem.textContent = `${exerciseName} - ${sets} sets x ${reps} reps at ${weight} lbs`;

    workoutList.appendChild(workoutItem);

    workoutForm.reset();

    console.log("Form submitted");
});