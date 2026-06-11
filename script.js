const form=document.getElementById("leadForm");
const container=document.getElementById("leadContainer");

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let status=document.getElementById("status").value;

let card=document.createElement("div");

card.classList.add("card");

card.innerHTML=`
<h3>${name}</h3>
<p>${email}</p>
<p>Status: ${status}</p>

<button onclick="this.parentElement.remove()">
Delete
</button>
`;

container.appendChild(card);

form.reset();

});