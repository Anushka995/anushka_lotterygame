let score = 0;

        function playGame() {
            let n1 = Math.floor(Math.random() * 5) + 1;
            let n2 = Math.floor(Math.random() * 5) + 1;
            let n3 = Math.floor(Math.random() * 5) + 1;

            document.getElementById("box1").innerText = n1;
            document.getElementById("box2").innerText = n2;
            document.getElementById("box3").innerText = n3;

            if (n1 === n2 && n2 === n3) {
                score += 10;
                alert("You WON +10 points")
            }
            if (n1 === n2 || n2 === n3 || n1==n3) {
                score += 5;
            }
             else {
                document.getElementById("message").innerText = "❌ Try Again!";
            }

            document.getElementById("score").innerText = score;
        }