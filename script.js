/* DARK MODE */

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

/* FAQ */

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});

/* COUNTER ANIMATION */

function animateCounter(id, target, speed){

    let count = 0;

    const counter = document.getElementById(id);

    const update = () => {

        count++;

        counter.innerText = count;

        if(count < target){
            setTimeout(update, speed);
        }

    }

    update();
}

animateCounter("marketCounter", 2, 500);
animateCounter("populationCounter", 19, 100);
animateCounter("countriesCounter", 120, 20);

/* CHART */

const ctx = document.getElementById('halalChart');

new Chart(ctx, {
    type: 'bar',

    data: {

        labels: [
            'Malaysia',
            'Singapore',
            'Indonesia',
            'UAE'
        ],

        datasets: [{

            label: 'Global Recognition',

            data: [95, 80, 85, 88],

            borderWidth: 1
        }]
    },

    options: {
        responsive:true
    }
});