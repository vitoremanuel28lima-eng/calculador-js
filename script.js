//para adicionar ao quadro, num ou contas
function adicionarNoVisor(valor){
    document.getElementById('visor').value +=  valor;
}
//limpar o visor
function limparVisor(){
    document.getElementById('visor').value='';
}
//caso algo de errado
function calcular(){
    let conta=document.getElementById('visor').value;
    try{
        let resposta=eval(conta);
        document.getElementById('visor').value=resposta;
    }
    catch(error){
        document.getElementById('visor').value='Error';
    }
}