function yesClicked() {

    // First page hide
    document.querySelector(".page").style.display = "none";

    // YES page show
    document.getElementById("yesPage").style.display = "flex";

}


function noClicked() {

    // First page hide
    document.querySelector(".page").style.display = "none";

    // NO page show
    document.getElementById("noPage").style.display = "flex";

}


function goBack() {

    // NO page hide
    document.getElementById("noPage").style.display = "none";

    // First page show
    document.querySelector(".page").style.display = "flex";

}


function clickNext() {

    // YES page hide
    document.getElementById("yesPage").style.display = "none";

    // Birthday page show
    document.getElementById("birthdayPage").style.display = "flex";

}


function nextPage() {

    alert("Next surprise coming... 💌");

}