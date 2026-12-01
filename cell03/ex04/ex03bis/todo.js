$(document).ready(function () {
    function saveCookies() {
        const items = [];
        $("#ft_list div").each(function () {
            items.push($(this).text());
        });
        const jsonStr = encodeURIComponent(JSON.stringify(items));
        const d = new Date();
        d.setTime(d.getTime() + (365 * 24 * 60 * 60 * 1000));
        document.cookie = "todos=" + jsonStr + "; expires=" + d.toUTCString() + "; path=/";
    }

    function loadCookies() {
        const cookies = document.cookie.split("; ");
        for (let i = 0; i < cookies.length; i++) {
            const parts = cookies[i].split("=");
            if (parts[0] === "todos" && parts[1]) {
                try {
                    const items = JSON.parse(decodeURIComponent(parts[1]));
                    for (let j = items.length - 1; j >= 0; j--) {
                        addTodoElement(items[j], false);
                    }
                } catch (e) {
                    console.error("Failed to parse cookie", e);
                }
            }
        }
    }

    function addTodoElement(text, shouldSave = true) {
        const $todoDiv = $("<div></div>").text(text);

        $todoDiv.on("click", function () {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove();
                saveCookies();
            }
        });

        $("#ft_list").prepend($todoDiv);

        if (shouldSave) {
            saveCookies();
        }
    }

    $("#newBtn").on("click", function () {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && task.trim() !== "") {
            addTodoElement(task.trim());
        }
    });

    loadCookies();
});
