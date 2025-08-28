let tarefas = []
const listaTarefas = document.getElementById("listaTarefas")


    

function adicionarTarefa() {


    let mensagem = "Tarefa adicionada com sucesso!"

    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()

    if (tarefa == ""){
        mensagem = "É necessário digitar uma tarefa para ser adiconada."
        document.getElementById("mensagem").style.color = 'red';
    }else{

    

    if (!document.getElementById("buttonCleanAll")){
    const buttonCleanAll = document.createElement("button")
    buttonCleanAll.id = "buttonCleanAll"
    buttonCleanAll.textContent = "Limpar Tudo"
    buttonCleanAll.onclick = () => limparLista(buttonCleanAll)
    botoes.appendChild(buttonCleanAll)}

    

    document.getElementById("mensagem").style.color = 'green';
    

    tarefas.push(tarefa)
    renderizarTarefa()
    }
    document.getElementById("mensagem").textContent = mensagem;
    inputTarefa.value = ""
}


function renderizarTarefa(){
    listaTarefas.innerHTML = ""


    for (let i = 0; i < tarefas.length; i++){

        let criarTarefas = document.createElement("li")
        criarTarefas.textContent = tarefas[i]

        let buttonRemove = document.createElement("button")
        buttonRemove.className = "remover" 
        buttonRemove.textContent = "Remover"
        buttonRemove.onclick = () => removerTarefa(i)

        let buttonEdit = document.createElement("button")
        buttonEdit.className = "editar"
        buttonEdit.textContent = "Editar"
        buttonEdit.onclick = () => editarTarefa(i)
        
        

        criarTarefas.appendChild(buttonRemove)
        listaTarefas.appendChild(criarTarefas)
        criarTarefas.appendChild(buttonEdit)

    }

}

function removerTarefa(i) {

    mensagem = "Tarefa excluída com sucesso!"
    document.getElementById("mensagem").textContent = mensagem;
    document.getElementById("mensagem").style.color = 'red';


    tarefas.splice(i, 1)
    renderizarTarefa() 

    if (tarefas.length === 0){
    const botao = document.getElementById("buttonCleanAll")
    if (botao) botao.remove()
    }
    
   


}


function editarTarefa(i){

    
    
    const textEditor = prompt("Edite esta tarefa:")

    if (textEditor === null) {return;}

    const textoLimpo = textEditor.trim();
    if (textoLimpo === ""){
        mostrarMensagem("Você deve escrever algo para editar a tarefa!", "red")
        return;
    }

    tarefas[i] = textoLimpo;
    renderizarTarefa()
    mostrarMensagem("Tarefa editada com sucesso!", "blue")
}

function limparLista(buttonCleanAll){
    if(tarefas.length === 0){

        mensagem = "É preciso adicionar tarefas para limpar a lista.";
        document.getElementById("mensagem").textContent = mensagem;
        document.getElementById("mensagem").style.color = 'red';
    

    }else{
        mensagem = "Lista completamente limpa com sucesso!"
        document.getElementById("mensagem").textContent = mensagem;
        document.getElementById("mensagem").style.color = '#004d00ff';

        const botao = document.getElementById("buttonCleanAll")
        if (botao) botao.remove()

        listaTarefas.innerHTML = ""
        tarefas = []
        
    }
}

 
function mostrarMensagem(texto, cor) {

    const mensagemE1 = document.getElementById("mensagem");
    mensagemE1.textContent = texto;
    mensagemE1.style.color = cor;
}
