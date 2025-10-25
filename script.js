document.addEventListener('DOMContentLoaded', () => {

    const getStorage = (key) => JSON.parse(localStorage.getItem(key)) || [];
    const setStorage = (key, data) => localStorage.setItem(key, JSON.stringify(data));

    const formFilme = document.getElementById('form-filme');
    if (formFilme) {
        formFilme.addEventListener('submit', (e) => {
            e.preventDefault();

            const novoFilme = {
                id: Date.now(),
                titulo: document.getElementById('titulo').value,
                genero: document.getElementById('genero').value,
                descricao: document.getElementById('descricao').value,
                classificacao: document.getElementById('classificacao').value,
                duracao: document.getElementById('duracao').value,
                estreia: document.getElementById('estreia').value,
            };

            const filmes = getStorage('filmes');
            filmes.push(novoFilme);
            setStorage('filmes', filmes);

            alert('Filme salvo com sucesso!');
            formFilme.reset();
        });
    }

    const formSala = document.getElementById('form-sala');
    if (formSala) {
        formSala.addEventListener('submit', (e) => {
            e.preventDefault();

            const novaSala = {
                id: Date.now(),
                nome: document.getElementById('nome').value,
                capacidade: document.getElementById('capacidade').value,
                tipo: document.getElementById('tipo').value,
            };

            const salas = getStorage('salas');
            salas.push(novaSala);
            setStorage('salas', salas);

            alert('Sala salva com sucesso!');
            formSala.reset();
        });
    }

    const formSessao = document.getElementById('form-sessao');
    if (formSessao) {
        const selectFilme = document.getElementById('select-filme');
        const selectSala = document.getElementById('select-sala');

        const filmes = getStorage('filmes');
        const salas = getStorage('salas');

        selectFilme.innerHTML = '<option value="">Selecione um filme</option>';
        filmes.forEach(filme => {
            selectFilme.innerHTML += `<option value="${filme.id}">${filme.titulo}</option>`;
        });

        selectSala.innerHTML = '<option value="">Selecione uma sala</option>';
        salas.forEach(sala => {
            selectSala.innerHTML += `<option value="${sala.id}">${sala.nome} (${sala.tipo})</option>`;
        });

        formSessao.addEventListener('submit', (e) => {
            e.preventDefault();

            const novaSessao = {
                id: Date.now(),
                filmeId: document.getElementById('select-filme').value,
                salaId: document.getElementById('select-sala').value,
                dataHora: document.getElementById('dataHora').value,
                preco: document.getElementById('preco').value,
                idioma: document.getElementById('idioma').value,
                formato: document.getElementById('formato').value,
            };

            const sessoes = getStorage('sessoes');
            sessoes.push(novaSessao);
            setStorage('sessoes', sessoes);

            alert('Sessão salva com sucesso!');
            formSessao.reset();
        });
    }

    const formVenda = document.getElementById('form-venda');
    if (formVenda) {
        const selectSessao = document.getElementById('select-sessao');

        const sessoes = getStorage('sessoes');
        const filmes = getStorage('filmes');
        const salas = getStorage('salas');

        selectSessao.innerHTML = '<option value="">Selecione uma sessão</option>';
        sessoes.forEach(sessao => {
            const filme = filmes.find(f => f.id == sessao.filmeId);
            const sala = salas.find(s => s.id == sessao.salaId);

            if (filme && sala) {
                const dataFormatada = new Date(sessao.dataHora).toLocaleString('pt-BR');
                selectSessao.innerHTML += `
                    <option value="${sessao.id}">
                        ${filme.titulo} - ${sala.nome} (${dataFormatada})
                    </option>
                `;
            }
        });

        const urlParams = new URLSearchParams(window.location.search);
        const sessaoIdQuery = urlParams.get('sessaoId');
        if (sessaoIdQuery) {
            selectSessao.value = sessaoIdQuery;
        }

        formVenda.addEventListener('submit', (e) => {
            e.preventDefault();

            const novoIngresso = {
                id: Date.now(),
                sessaoId: document.getElementById('select-sessao').value,
                cliente: document.getElementById('cliente').value,
                cpf: document.getElementById('cpf').value,
                assento: document.getElementById('assento').value,
                pagamento: document.getElementById('pagamento').value,
            };

            const ingressos = getStorage('ingressos');
            ingressos.push(novoIngresso);
            setStorage('ingressos', ingressos);

            alert('Venda confirmada com sucesso!');
            formVenda.reset();
        });
    }

    const listaSessoes = document.getElementById('lista-sessoes');
    if (listaSessoes) {
        const sessoes = getStorage('sessoes');
        const filmes = getStorage('filmes');
        const salas = getStorage('salas');

        listaSessoes.innerHTML = '';

        if (sessoes.length === 0) {
            listaSessoes.innerHTML = '<tr><td colspan="5">Nenhuma sessão cadastrada.</td></tr>';
        } else {
            sessoes.forEach(sessao => {
                const filme = filmes.find(f => f.id == sessao.filmeId);
                const sala = salas.find(s => s.id == sessao.salaId);

                if (filme && sala) {
                    const dataFormatada = new Date(sessao.dataHora).toLocaleString('pt-BR');
                    const precoFormatado = parseFloat(sessao.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

                    listaSessoes.innerHTML += `
                        <tr>
                            <td>${filme.titulo}</td>
                            <td>${sala.nome}</td>
                            <td>${dataFormatada}</td>
                            <td>${precoFormatado}</td>
                            <td>
                                <a href="venda-ingressos.html?sessaoId=${sessao.id}" class="btn-comprar">Comprar</a>
                            </td>
                        </tr>
                    `;
                }
            });
        }
    }
});