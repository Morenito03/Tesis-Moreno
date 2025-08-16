function askQuestion() {
    const question = document.getElementById("questionInput").value;
    fetch("http://127.0.0.1:8000/ask/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("answer").innerText = data.respuesta;
    })
    .catch(error => {
        console.error("Error al obtener respuesta:", error);
        document.getElementById("answer").innerText = "Error al obtener respuesta";
    });
}
