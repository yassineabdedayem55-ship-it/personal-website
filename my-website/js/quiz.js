var answers = ["Yassine", "ISIMS", "Big Data", "IIT", "PyCharm", 
    "IntelliJ IDEA", "C", "MySQL", "MongoDB", "A CV analyzer", "Securas", 
    "CPC ISIMS", "Running", "Football"];

function checkQuiz() {
    var score = 0;
    var list = "";

    for (var i = 0; i < answers.length; i++) {
        var choices = document.quiz["q" + (i + 1)];

        for (var j = 0; j < choices.length; j++) {
            if (choices[j].checked && choices[j].value == answers[i]) {
                score++;
            }
        }

        list = list + (i + 1) + ". " + answers[i] + "\n";
    }

    document.getElementById("score").value = score + " / " + answers.length;
    document.getElementById("answers").value = list;
}
