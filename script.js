// Seleção dos elementos
const btnCadastrar = document.getElementById('btnCadastrar');
const btnLimpar    = document.getElementById('btnLimpar');
const btnTema      = document.getElementById('btnTema');
const lista        = document.getElementById('lista');
const destaque     = document.getElementById('destaque');
const destaqueNome = document.getElementById('destaque-nome');
const destaqueInfo = document.getElementById('destaque-info');
const msgErro      = document.getElementById('msg-erro');
const html         = document.documentElement;

// Alternar tema claro/escuro
btnTema.addEventListener('click', () => {
  const escuro = html.dataset.theme === 'dark';
  html.dataset.theme = escuro ? 'light' : 'dark';
  btnTema.textContent = escuro ? '🌙 Tema escuro' : '☀️ Tema claro';
});

// Cadastrar produto
btnCadastrar.addEventListener('click', () => {
  const nome      = document.querySelector('#nome').value;
  const preco     = document.querySelector('#preco').value;
  const categoria = document.querySelector('#categoria').value;

  // Validação: exibe mensagem na página sem usar alert
  if (!nome || !preco || !categoria) {
    msgErro.textContent = 'Preencha todos os campos antes de cadastrar.';
    msgErro.style.display = 'block';
    return;
  }

  // Oculta mensagem de erro se existia
  msgErro.style.display = 'none';
  msgErro.textContent = '';

  const precoFmt = parseFloat(preco).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  // Atualiza área de destaque via style (requisito 5)
  destaque.style.display       = 'block';
  destaque.style.backgroundColor = '#dbeafe';
  destaque.style.color           = '#1e3a5f';
  destaque.style.padding         = '1rem 1.25rem';
  destaque.style.border          = '1px solid #3b82f6';
  destaque.style.borderRadius    = '8px';
  destaque.style.marginBottom    = '1.25rem';

  destaqueNome.textContent = nome;
  destaqueInfo.textContent = `${precoFmt} · ${categoria}`;

  // Cria item da lista com createElement + appendChild (requisito 6)
  const li = document.createElement('li');

  // Conteúdo do item (requisito 7: nome, preço e categoria)
  li.innerHTML = `
    <span>${nome} <span class="produto-categoria">— ${categoria}</span></span>
    <span>${precoFmt}</span>
  `;

  // classList.add para estilizar o item (requisito 8)
  li.classList.add('produto-item');

  // setAttribute com title (requisito 9)
  li.setAttribute('title', 'Produto cadastrado pelo usuário');

  lista.appendChild(li);

  // Limpa os campos (requisito 10)
  document.querySelector('#nome').value      = '';
  document.querySelector('#preco').value     = '';
  document.querySelector('#categoria').value = '';
});

// Limpar lista
btnLimpar.addEventListener('click', () => {
  lista.innerHTML = '';
  destaque.style.display = 'none';
});