function showMorning() {

    document.getElementById("morning").style.display = "block";

    document.getElementById("night").style.display = "none";

}

function showNight() {

    document.getElementById("morning").style.display = "none";

    document.getElementById("night").style.display = "block";

}
/*setting greeting cookie */

function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {

    const d = new Date();

    let now = d.getTime()

    d.setTime(now + (cookie_validity_in_days * 24 * 60 * 60 * 1000));

    let expires = "expires=" + d.toUTCString();

    document.cookie = cookie_name + "=" + cookie_value + ";" + expires + ";path=/";

    console.log("ok, I'm setting:", cookie_name, "=", cookie_value);
}
/*retrieving data */
function getCookie(cname) {

    let name = cname + "=";

    let ca = document.cookie.split(';');

    for (let i = 0; i < ca.length; i++) {

        let c = ca[i];

        while (c.charAt(0) == ' ') {

            c = c.substring(1);
        }

        if (c.indexOf(name) == 0) {

            return c.substring(name.length, c.length);
        }
    }

    return "";
}
/*actual greeting + keeping name for 30 days */
function checkCookie() {

    let user = getCookie("username");

    if (user != "") {

        document.getElementById('salutation').innerText = 'Hello ' + user + "! You're glowing today. It's nice to see you again!";

    } else {

        user = prompt("Welcome to Balanskin! Enter your first name if you'd like me to remember you for 30 days.", "");

        if (user != "" && user != null) {

            setCookie("username", user, 30);

            document.getElementById('salutation').innerText = 'Hello ' + user + ', welcome to Balanskin!';

        }
    }
}