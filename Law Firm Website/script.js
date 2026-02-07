document.getElementById("consultForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const msgBox = document.getElementById("formMsg");

    msgBox.innerHTML = `
        <div class="alert alert-success">
            Thank you ${name}! Your consultation request has been submitted.
        </div>
    `;

    this.reset();
});
