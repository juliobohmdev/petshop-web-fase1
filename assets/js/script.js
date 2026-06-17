// Horário mostrado no cabeçalho.
function atualizarRelogio() {
  const relogio = document.getElementById('relogio');
  if (!relogio) return;

  const agora = new Date();
  relogio.textContent = agora.toLocaleString('pt-BR');
}

// Evita selecionar uma data anterior ao dia atual.
function configurarDataMinima() {
  const campoData = document.getElementById('dataAgendamento');
  if (!campoData) return;

  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  campoData.min = `${ano}-${mes}-${dia}`;
}

function aplicarMascaraCpf(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function aplicarMascaraTelefone(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

function configurarMascaras() {
  const cpf = document.getElementById('clienteCpf');
  const telefone = document.getElementById('clienteTelefone');

  if (cpf) {
    cpf.addEventListener('input', () => {
      cpf.value = aplicarMascaraCpf(cpf.value);
    });
  }

  if (telefone) {
    telefone.addEventListener('input', () => {
      telefone.value = aplicarMascaraTelefone(telefone.value);
    });
  }
}

// Atualiza o resumo conforme as escolhas do formulário.
function atualizarResumoAgendamento() {
  const resumo = document.getElementById('resumoAgendamento');
  if (!resumo) return;

  const servicos = [...document.querySelectorAll('.servico:checked')];
  const metodo = document.getElementById('metodoAgendamento')?.value;
  const data = document.getElementById('dataAgendamento')?.value;
  const hora = document.getElementById('horaAgendamento')?.value;

  if (servicos.length === 0 || !metodo || !data || !hora) {
    resumo.textContent = 'Selecione serviço, forma de atendimento, data e horário.';
    return;
  }

  let total = servicos.reduce((soma, item) => soma + Number(item.dataset.valor), 0);
  if (metodo === 'Tele-busca') total += 20;

  const nomesServicos = servicos.map(item => item.value).join(' e ');
  const dataFormatada = new Date(`${data}T${hora}`).toLocaleString('pt-BR');

  resumo.textContent = `${nomesServicos} | ${metodo} | ${dataFormatada} | Valor previsto: R$ ${total.toFixed(2).replace('.', ',')}`;
}

function configurarResumo() {
  const campos = document.querySelectorAll('.servico, #metodoAgendamento, #dataAgendamento, #horaAgendamento');
  campos.forEach(campo => campo.addEventListener('change', atualizarResumoAgendamento));
}

function configurarFormulario() {
  const form = document.getElementById('formAgendamento');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    const servicoSelecionado = document.querySelectorAll('.servico:checked').length > 0;
    const erroServico = document.getElementById('erroServico');

    if (!servicoSelecionado) {
      erroServico?.classList.remove('d-none');
    } else {
      erroServico?.classList.add('d-none');
    }

    if (!form.checkValidity() || !servicoSelecionado) {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    event.preventDefault();
    const nome = document.getElementById('clienteNome').value;
    const pet = document.getElementById('petNome').value;
    const mensagem = document.getElementById('mensagemSucesso');

    mensagem.textContent = `Cadastro recebido. Cliente: ${nome}. Pet: ${pet}.`;
    mensagem.classList.remove('d-none');
    form.classList.add('was-validated');
  });

  form.addEventListener('reset', function () {
    setTimeout(() => {
      form.classList.remove('was-validated');
      document.getElementById('mensagemSucesso')?.classList.add('d-none');
      document.getElementById('erroServico')?.classList.add('d-none');
      atualizarResumoAgendamento();
    }, 0);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  atualizarRelogio();
  setInterval(atualizarRelogio, 1000);
  configurarDataMinima();
  configurarMascaras();
  configurarResumo();
  configurarFormulario();
});
