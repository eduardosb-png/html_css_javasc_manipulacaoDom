const btnCadastrar = document.getElementById('btnCadastrar');
const btnLimpar    = document.getElementById('btnLimpar');
const btnTema      = document.getElementById('btnTema');
const lista        = document.getElementById('lista');
const destaque     = document.getElementById('destaque');
const destaqueNome = document.getElementById('destaque-nome');
const destaqueInfo = document.getElementById('destaque-info');
const msgErro      = document.getElementById('msg-erro');
const html         = document.documentElement;

btnTema.addEventListener('click', () => {
  const escuro = html.dataset.theme === 'dark';
  html.dataset.theme = escuro ? 'light' : 'dark';
  btnTema.textContent = escuro ? 'Tema escuro' : 'Tema claro';
});

btnCadastrar.addEventListener('click', () => {
  const nome      = document.querySelector('#nome').value;
  const preco     = document.querySelector('#preco').value;
  const categoria = document.querySelector('#categoria').value;

  if (!nome || !preco || !categoria) {
    msgErro.textContent = 'Preencha todos os campos antes de cadastrar.';
    msgErro.style.display = 'block';
    return;
  }

  msgErro.style.display = 'none';
  msgErro.textContent = '';

  const precoFmt = parseFloat(preco).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  destaque.style.display = 'block';

  destaqueNome.textContent = nome;
  destaqueInfo.textContent = `${precoFmt} · ${categoria}`;

  const li = document.createElement('li');

  li.innerHTML = `
    <span>${nome} <span class="produto-categoria">— ${categoria}</span></span>
    <span>${precoFmt}</span>
  `;

  li.classList.add('produto-item');

  li.setAttribute('title', 'Produto cadastrado pelo usuário');

  lista.appendChild(li);

  document.querySelector('#nome').value      = '';
  document.querySelector('#preco').value     = '';
  document.querySelector('#categoria').value = '';
});

btnLimpar.addEventListener('click', () => {
  lista.innerHTML = '';
  destaque.style.display = 'none';
});