function checkForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("msg").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill in all the fields.");
        return false;
    }

    var at = -1;
    var atCount = 0;
    var spaces = 0;
    var dot = false;

    for (var i = 0; i < email.length; i++) {
        if (email[i] == "@") {
            at = i;
            atCount++;
        }
        if (email[i] == " ") {
            spaces++;
        }
    }

    for (var j = at + 2; j < email.length - 1; j++) {
        if (email[j] == ".") {
            dot = true;
        }
    }

    if (atCount != 1 || at == 0 || spaces > 0 || dot == false) {
        alert("Please enter a valid email, for example name@gmail.com");
        return false;
    }

    return true;
}