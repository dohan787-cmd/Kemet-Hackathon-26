
const profile =JSON.parse(localStorage.getItem("profile"));

document.getElementById("welcome").innerText =
`Hello hero,${profile.fullname}!👋`;
