async function sendMessage() {
    const input = document.getElementById("user-input").value;
    const chatBox = document.getElementById("chat-box");

    if (input.trim() === "") return; // jangan kirim pesan kosong

    // tampilkan pesan user
    chatBox.innerHTML += `<p><b>You:</b> ${input}</p>`;

    // kirim pesan ke backend
    try {
        const response = await fetch("http://127.0.0.1:5000/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: input })
        });

        const data = await response.json();

        // tampilkan jawaban AI
        chatBox.innerHTML += `<p><b>Jenviel.ai:</b> ${data.reply}</p>`;

        // scroll otomatis ke bawah
        chatBox.scrollTop = chatBox.scrollHeight;

        // bersihkan input
        document.getElementById("user-input").value = "";

    } catch (error) {
        console.error("Error:", error);
        chatBox.innerHTML += `<p style="color:red;"><b>Jenviel.ai:</b> Ada error, coba lagi.</p>`;
    }
}

// optional: tekan enter untuk kirim
document.getElementById("user-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});
