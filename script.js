function addTask(){
    const input = document.getElementById("input");
    const text = input.value;

    if(text === "") return;

    btnk.onclick = function(){
        btnk.style.textDecoratoin = "line-through";
    };

    const btn = document.createElement("button");
    btn.textContent = "削除";

    btn.onclick = function(){
        li.remove();
    };

    li.appendChild(btn);
    document.getElementById("list").appendChild(li);

    input.value = "";
}