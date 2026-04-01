// Typing effect
const text = "Lakshmipathi D 😎";
let i = 0;

function typing(){
  if(i < text.length){
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

// Scroll
function scrollToContact(){
  document.getElementById("contact").scrollIntoView({behavior:"smooth"});
}

// Form Submit
document.getElementById("contactForm").addEventListener("submit", async (e)=>{
  e.preventDefault();

  const data = {
    name: name.value,
    email: email.value,
    message: message.value
  };

  const res = await fetch("http://localhost:5000/contact",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data)
  });

  const result = await res.json();
  document.getElementById("responseMsg").innerText = result.message;
});