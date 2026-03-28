
        function filterSelection(c) {
            var x, i;
            x = document.getElementsByClassName("filter-item");
            if (c == "all") c = "";
            for (i = 0; i < x.length; i++) {
                x[i].style.display = "none";
                if (x[i].className.indexOf(c) > -1) {
                    x[i].style.display = "block";
                }
            }
            
        
            let btns = document.getElementsByClassName("filter-btn");
            for (let btn of btns) {
                btn.classList.remove("active");
                if(btn.innerText.toLowerCase() === c || (c === "" && btn.innerText === "Show All")) {
                    btn.classList.add("active");
                }
            }
        }