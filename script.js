const form = document.querySelector("#form")
const nameInput = document.querySelector("#name")
const emailInput = document.querySelector("#email")
const passwordInput = document.querySelector("#password")
const jobSelect = document.querySelector("#job")
const messageTextarea = document.querySelector("#message")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    // Verifica se o nome está vazio
    if(nameInput.value === "") {
        alert("Por favor, preencha o seu nome")
    return
    }

    // Verificar se o e-mail está preenchido e se é válido
    if(emailInput.value === "" || !isEmailValid(emailInput.value)) {
        alert("Por favor, preenche o seu email")
        return
    }

    // Verificar se a está preenchida
    if(!validatePassword(passwordInput.value, 8)) {
        alert("A senha precisa ser no mínimo 8 digitos.")
    }

    


    // Verificar se a situação foi selecionada
if(jobSelect.value="") {
    alert("Por favor, selecione a sua situação")
    return
}

    // Verifica se a mensagem está preenchida
    if(messageTextarea.value === "")
        alert("Escreva uma mensagem")
    return

    // Função que válida e-mail
function isEmailValid(email) {

    // Cria uma regex para validar o email
    const emailRegex = new RegExp(
        // usuario12@host.com.br
        /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-z]{2,}$/ 
    )

    if(emailRegex.test(email)) {
        return true
    } 

    return false

    // Se todos os campos estiverem corretamente preenchidos, envie o form
}

    form.submit()
})


    // Função que valida a senha
function validatePassword(password, minDigits) {
    if(password.length >= minDigits) {
        // Senha valida
        return true 
    }
        // Senha inválida
        return false
}