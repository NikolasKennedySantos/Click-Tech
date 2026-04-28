// ===== ABAS =====

function perfilMostrarAba(id, btn){

document
.querySelectorAll(".perfil-aba")
.forEach(aba =>
aba.classList.remove("ativa")
)

document
.getElementById(id)
.classList.add("ativa")

document
.querySelectorAll(".perfil-menu-item")
.forEach(item =>
item.classList.remove("ativo")
)

btn.classList.add("ativo")

}



// ===== SALVAR =====

function perfilSalvarDados(){

let nome =
document
.getElementById("perfil-nomeInput")
.value

document
.getElementById("perfil-nomeSidebar")
.innerText =
nome.split(" ")[0]

alert("Dados atualizados!")

}



// ===== FOTO =====

let perfilCropper

const upload =
document.getElementById("perfil-uploadFoto")

const modal =
document.getElementById("perfil-modalCrop")

const imgCrop =
document.getElementById("perfil-imagemCrop")

upload.addEventListener("change", function(e){

const file = e.target.files[0]

if(!file) return

const reader = new FileReader()

reader.onload = function(){

imgCrop.src = reader.result

modal.style.display = "flex"

perfilCropper =
new Cropper(imgCrop, {

aspectRatio: 1,

viewMode: 1,

autoCropArea: 0.8,

responsive: true,

background: false,

movable: true,

zoomable: true,

scalable: false,

rotatable: false

})

}

reader.readAsDataURL(file)

})



function perfilCancelarCrop(){

modal.style.display="none"

perfilCropper.destroy()

}



function perfilAplicarCrop(){

const canvas =
perfilCropper.getCroppedCanvas({

width:300,
height:300

})

const imgURL =
canvas.toDataURL()

document
.getElementById("perfil-avatarPrincipal")
.src = imgURL

document
.getElementById("perfil-avatarSidebar")
.src = imgURL

modal.style.display="none"

perfilCropper.destroy()

}



function perfilRemoverFoto(){

const defaultImg =
"https://i.pravatar.cc/150?img=3"

document
.getElementById("perfil-avatarPrincipal")
.src = defaultImg

document
.getElementById("perfil-avatarSidebar")
.src = defaultImg

}

function irParaPerfil(){

window.location.href = "technical-perfil.html";

}

function voltarPagina() {

window.history.back();

}

