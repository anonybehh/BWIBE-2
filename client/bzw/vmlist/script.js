function openVM(vm) {
    if (vm == "bwibe1") {
        redirect("../classic/");
    } else if (vm == "bwibe2") {
        redirect("../");
    }
}
function redirect(URL) {
    window.location.href = URL;
}
