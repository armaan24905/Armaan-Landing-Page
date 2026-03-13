// Smooth Scroll for Navbar
document.querySelectorAll("nav a").forEach(link => {
link.addEventListener("click", function(e){
e.preventDefault()
const target = document.querySelector(this.getAttribute("href"))
target.scrollIntoView({
behavior:"smooth"
})
})
})
// Hero Button → Features
function scrollToFeatures(){
const section = document.getElementById("features")
section.scrollIntoView({
behavior:"smooth"
})
}
// Contact Form Handling
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", function(e){
e.preventDefault();
const data = new FormData(form);
fetch("https://formspree.io/f/xaqpyjow",{
method:"POST",
body:data,
headers:{
'Accept':'application/json'
}
})
.then(response=>{
status.innerHTML="✅ Message Sent!";
status.classList.add("show");
form.reset();
setTimeout(()=>{
status.classList.remove("show");
},3000);
})
.catch(error=>{
status.innerHTML="❌ Error sending message";
status.classList.add("show");
});
});
// Scroll Reveal Animation
const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})
document.querySelectorAll("section").forEach(section=>{
section.classList.add("hidden")
observer.observe(section)
})
// Feature Card Click Interaction
document.querySelectorAll(".card").forEach(card=>{
card.addEventListener("click", ()=>{
alert("This feature helps improve website performance and user experience.")
})
})
// Service Card Click Interaction
document.querySelectorAll(".service").forEach(service=>{
service.addEventListener("click", ()=>{
alert("You selected one of our services. Contact us to learn more.")
})
})