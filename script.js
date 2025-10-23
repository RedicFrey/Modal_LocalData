document.getElementById('theme-toggle').onclick = function() {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');
    const currentBg = getComputedStyle(root).getPropertyValue('--background').trim();
    if (currentBg === '#181818') {
        // Modo claro
        root.style.setProperty('--background', '#F5F5F5');
        root.style.setProperty('--text', '#232323');
        root.style.setProperty('--secondary', '#FF6A00');
        root.style.setProperty('--primary-text', '#F5F5F5');
        btn.textContent = 'Modo Escuro';
    } else {
        // Modo escuro
        root.style.setProperty('--background', '#181818');
        root.style.setProperty('--text', '#F5F5F5');
        root.style.setProperty('--secondary', '#232323');
        root.style.setProperty('--primary-text', '#FF6A00');
        btn.textContent = 'Modo Claro';
    }
};

function abrir(){
    document.getElementById("myModal").style.display = "block"
}

function fechar(){
    document.getElementById("myModal").style.display = "none"
}

var modal = document.getElementById("myModal");

window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }

  function mascara_cpf(){
    let cpf_formatado = document.getElementById("cpf").value

    if(cpf_formatado[3] != "." && cpf_formatado[3] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,3) + "." + cpf_formatado[3]
    }

    if(cpf_formatado[7] != "." && cpf_formatado[7] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,7) + "." + cpf_formatado[7]
    }

    if(cpf_formatado[11] != "-" && cpf_formatado[11] != undefined){
        document.getElementById("cpf").value =cpf_formatado.slice(0,11) + "-" + cpf_formatado[11]
    }
}

function mascara_tel(){
    let tel_formatado = document.getElementById("tel").value

    if(tel_formatado[0] != "(" && tel_formatado[0] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,0) + "(" + tel_formatado[0]
    }

    if(tel_formatado[3] != ")" && tel_formatado[3] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,3) + ")" + " " + tel_formatado[3] + " "
    }

    if(tel_formatado[11] != "-" && tel_formatado[11] != undefined){
        document.getElementById("tel").value =tel_formatado.slice(0,11) + "-" + tel_formatado[11]
    }
}