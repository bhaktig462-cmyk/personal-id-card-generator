function generateCard() {

    let name = document.getElementById("name").value;
    let idNumber = document.getElementById("idNumber").value;
    let course = document.getElementById("course").value;
    let college = document.getElementById("college").value;
    let email = document.getElementById("email").value;

    let photoInput = document.getElementById("photo");

    if (!name || !idNumber || !course || !college || !email) {
        alert("Please fill all the details!");
        return;
    }

    let photo = "";

    if (photoInput.files.length > 0) {
        photo = URL.createObjectURL(photoInput.files[0]);
    }

    document.getElementById("idCard").innerHTML = `
        <div class="card mx-auto p-4 shadow"
             style="max-width: 350px; background: white;">

            <h3 class="text-center text-primary">
                PERSONAL ID CARD
            </h3>

            <hr>

            ${photo ? `<img src="${photo}" width="100" height="100"
            style="object-fit:cover; border-radius:50%; margin:auto;">` : ""}

            <h4 class="mt-3">${name}</h4>

            <p><b>ID:</b> ${idNumber}</p>
            <p><b>Course:</b> ${course}</p>
            <p><b>College:</b> ${college}</p>
            <p><b>Email:</b> ${email}</p>

            <hr>
            <small>Valid Personal Identity Card</small>

        </div>
    `;
}