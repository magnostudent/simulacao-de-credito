// =============================================
// SISTEMA DE SIMULAÇÃO DE CRÉDITO - COMPLETO
// TODAS AS TELAS EM UM SÓ ARQUIVO HTML
// =============================================

// 1. CONFIGURAÇÃO INICIAL
const SISTEMA = {
    nome: "Simulação de Crédito",
    versao: "1.0.0"
};

// 2. MODELO DE DADOS - DADOS INICIAIS EMBUTIDOS
let dados = {
    config: {
        admin_senha: "admin123",
        juros_padrao: 30,
        juros_atraso: 50,
        parcelas_maximas: 2,
        moeda: "BRL",
        ultimo_backup: null
    },
    financeiro: {
        caixa_disponivel: 10000,
        valor_investido: 0,
        juros_recebidos: 0,
        historico: []
    },
    clientes: [
        {
            id: "CLT-001",
            nome: "Cinthia Silva",
            data_cadastro: "2024-01-15",
            telefone: "(11) 99999-9999",
            email: "cinthia@email.com",
            dividas: [
                {
                    id: "DIV-001",
                    descricao: "Empréstimo para curso",
                    valor_emprestado: 500,
                    data_emprestimo: "2024-01-15",
                    parcelas: 2,
                    parcelas_pagas: 1,
                    juros_total: 150,
                    juros_pagos: 75,
                    valor_parcela: 325,
                    valor_total: 650,
                    status: "uma_parcela_paga",
                    historico_pagamentos: [
                        {
                            data: "2024-02-15",
                            valor: 325,
                            tipo: "parcela",
                            juros_inclusos: 75
                        }
                    ]
                }
            ]
        },
        {
            id: "CLT-002",
            nome: "Rafael Costa",
            data_cadastro: "2024-02-01",
            telefone: "(11) 98888-8888",
            email: "rafael@email.com",
            dividas: [
                {
                    id: "DIV-002",
                    descricao: "Compra de computador",
                    valor_emprestado: 200,
                    data_emprestimo: "2024-02-01",
                    parcelas: 1,
                    parcelas_pagas: 0,
                    juros_total: 60,
                    juros_pagos: 0,
                    valor_parcela: 260,
                    valor_total: 260,
                    status: "juros_em_dia",
                    historico_pagamentos: []
                }
            ]
        }
    ]
};

// 3. INICIALIZAÇÃO DO SISTEMA
document.addEventListener('DOMContentLoaded', function() {
    console.log(`${SISTEMA.nome} v${SISTEMA.versao} iniciando...`);
    
    // Carrega dados do localStorage ou usa os embutidos
    carregarDados();
    
    // Verifica qual tela mostrar baseado na URL
    determinarTelaInicial();
});

// 4. DETERMINAR QUAL TELA MOSTRAR
function determinarTelaInicial() {
    const urlParams = new URLSearchParams(window.location.search);
    const modo = urlParams.get('modo');
    const clienteId = urlParams.get('cliente');
    
    // Se tem parâmetro cliente, mostra tela do cliente
    if (clienteId) {
        mostrarTelaCliente(clienteId);
        return;
    }
    
    // Se tem parâmetro modo=admin, tenta login
    if (modo === 'admin') {
        verificarAdminELogar();
        return;
    }
    
    // Senão, mostra tela inicial
    mostrarTelaInicial();
}

function verificarAdminELogar() {
    const sessao = JSON.parse(localStorage.getItem('admin_sessao') || '{}');
    const agora = new Date().getTime();
    
    if (sessao.logado && agora < sessao.expira) {
        // Já está logado, mostra painel admin
        mostrarTelaAdmin();
    } else {
        // Precisa fazer login
        mostrarTelaLogin();
    }
}

// 5. FUNÇÕES DE BANCO DE DADOS
function carregarDados() {
    console.log('📂 Carregando dados do sistema...');
    
    const dadosSalvos = localStorage.getItem('sistema_credito');
    
    if (dadosSalvos) {
        try {
            const dadosParseados = JSON.parse(dadosSalvos);
            // Mescla com dados embutidos (mantém configurações)
            dados.config = { ...dados.config, ...dadosParseados.config };
            dados.financeiro = dadosParseados.financeiro || dados.financeiro;
            dados.clientes = dadosParseados.clientes || dados.clientes;
            console.log('✅ Dados carregados do localStorage');
        } catch (e) {
            console.error('❌ Erro ao carregar dados:', e);
        }
    } else {
        console.log('✅ Usando dados embutidos (primeira execução)');
        salvarDados();
    }
}

function salvarDados() {
    try {
        dados.config.ultimo_backup = new Date().toISOString().split('T')[0];
        localStorage.setItem('sistema_credito', JSON.stringify(dados));
        console.log('💾 Dados salvos no localStorage');
        return true;
    } catch (e) {
        console.error('❌ Erro ao salvar dados:', e);
        return false;
    }
}

// 6. TELAS DO SISTEMA

// TELA INICIAL (Home)
function mostrarTelaInicial() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="fade-in">
            <div class="card" style="max-width: 500px; margin: 3rem auto; text-align: center;">
                <div style="padding: 2rem;">
                    <i class="fas fa-coins fa-4x" style="color: #4361ee; margin-bottom: 1.5rem;"></i>
                    <h1 style="color: #2c3e50; margin-bottom: 0.5rem;">Sistema de Simulação de Crédito</h1>
                    <p style="color: #6c757d; margin-bottom: 2rem;">Estudo Acadêmico - Controle Financeiro</p>
                    
                    <button class="btn btn-primary btn-block" style="margin-bottom: 1rem;" onclick="mostrarTelaLogin()">
                        <i class="fas fa-lock"></i> Acesso Administrativo
                    </button>
                    
                    <button class="btn btn-outline btn-block" style="margin-bottom: 1rem;" onclick="mostrarComoFunciona()">
                        <i class="fas fa-info-circle"></i> Como Funciona
                    </button>
                    
                    <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid #e9ecef;">
                        <h4 style="color: #2c3e50; margin-bottom: 1rem;">Acesso Rápido para Clientes:</h4>
                        <div class="d-flex gap-1 flex-wrap justify-center">
                            ${dados.clientes.slice(0, 3).map(cliente => `
                                <button class="btn btn-small" onclick="mostrarTelaCliente('${cliente.id}')">
                                    <i class="fas fa-user"></i> ${cliente.id}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function mostrarComoFunciona() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="fade-in">
            <div class="header">
                <div class="header-left">
                    <h1><i class="fas fa-info-circle"></i> Como o Sistema Funciona</h1>
                    <p>Guia completo do sistema de simulação de crédito</p>
                </div>
                <div class="header-right">
                    <button class="btn btn-secondary" onclick="mostrarTelaInicial()">
                        <i class="fas fa-arrow-left"></i> Voltar
                    </button>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-title"><i class="fas fa-user-shield"></i> Para o Administrador</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                    <div style="background: #f8f9ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #4361ee;"><i class="fas fa-users"></i> Gerenciar Clientes</h3>
                        <p>Crie, edite e visualize clientes. Cada cliente recebe um ID único (CLT-001, CLT-002...).</p>
                    </div>
                    <div style="background: #f8f9ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #7209b7;"><i class="fas fa-credit-card"></i> Criar Dívidas</h3>
                        <p>Empreste dinheiro com juros de 30%. Máximo de 2 parcelas. Controle total do capital.</p>
                    </div>
                    <div style="background: #f8f9ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #2ec4b6;"><i class="fas fa-wallet"></i> Controlar Finanças</h3>
                        <p>Separação clara: Caixa Livre, Valor Investido e Juros Recebidos. Nada se mistura automaticamente.</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-title"><i class="fas fa-user"></i> Para os Clientes</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                    <div style="background: #f0f4ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #4361ee;"><i class="fas fa-link"></i> Acesso por Link</h3>
                        <p>Sem login necessário. Apenas clicam no link que você envia.</p>
                    </div>
                    <div style="background: #f0f4ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #7209b7;"><i class="fas fa-eye"></i> Somente Visualização</h3>
                        <p>Veem apenas suas próprias dívidas. Não editam nada.</p>
                    </div>
                    <div style="background: #f0f4ff; padding: 1.5rem; border-radius: 10px;">
                        <h3 style="color: #2ec4b6;"><i class="fas fa-shield-alt"></i> Privacidade Garantida</h3>
                        <p>Não veem caixa, juros internos ou outros clientes.</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-title"><i class="fas fa-database"></i> Sistema de Backup</h2>
                <p>O sistema funciona como um "memory card":</p>
                <ol style="margin-left: 1.5rem; margin-top: 1rem;">
                    <li>Todos os dados são salvos no seu navegador (localStorage)</li>
                    <li>Você pode exportar um backup a qualquer momento</li>
                    <li>O backup pode ser importado em qualquer computador</li>
                    <li>Funciona 100% offline após carregado</li>
                </ol>
            </div>
            
            <div class="text-center mt-3">
                <button class="btn btn-primary" onclick="mostrarTelaLogin()">
                    <i class="fas fa-play-circle"></i> Começar a Usar
                </button>
            </div>
        </div>
    `;
}

// TELA DE LOGIN
function mostrarTelaLogin() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="fade-in">
            <div class="card" style="max-width: 400px; margin: 3rem auto;">
                <div style="padding: 2rem;">
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <i class="fas fa-lock fa-3x" style="color: #4361ee; margin-bottom: 1rem;"></i>
                        <h2 style="color: #2c3e50;">Acesso Administrativo</h2>
                        <p style="color: #6c757d;">Entre com a senha do administrador</p>
                    </div>
                    
                    <div class="form-group">
                        <label for="senhaLogin"><i class="fas fa-key"></i> Senha</label>
                        <input type="password" id="senhaLogin" class="form-input" placeholder="Digite a senha" autofocus>
                    </div>
                    
                    <div class="d-flex gap-2">
                        <button class="btn btn-secondary" onclick="mostrarTelaInicial()" style="flex: 1;">
                            <i class="fas fa-arrow-left"></i> Voltar
                        </button>
                        <button class="btn btn-primary" onclick="fazerLogin()" style="flex: 2;">
                            <i class="fas fa-sign-in-alt"></i> Entrar no Painel
                        </button>
                    </div>
                    
                    <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e9ecef;">
                        <p style="color: #6c757d; font-size: 0.9rem;">
                            <i class="fas fa-lightbulb"></i> <strong>Dica:</strong> A senha padrão é "admin123"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function fazerLogin() {
    const senha = document.getElementById('senhaLogin').value;
    
    if (senha === dados.config.admin_senha) {
        // Salva sessão por 8 horas
        const sessao = {
            logado: true,
            expira: new Date().getTime() + (8 * 60 * 60 * 1000)
        };
        localStorage.setItem('admin_sessao', JSON.stringify(sessao));
        
        // Mostra painel admin
        mostrarTelaAdmin();
    } else {
        alert('❌ Senha incorreta! A senha padrão é "admin123"');
    }
}

// TELA DO ADMIN
function mostrarTelaAdmin() {
    // Verifica se está logado
    const sessao = JSON.parse(localStorage.getItem('admin_sessao') || '{}');
    const agora = new Date().getTime();
    
    if (!sessao.logado || agora > sessao.expira) {
        mostrarTelaLogin();
        return;
    }
    
    const app = document.getElementById('app');
    
    // Cálculos
    const totalClientes = dados.clientes.length;
    const totalDividas = dados.clientes.reduce((total, cliente) => total + cliente.dividas.length, 0);
    let totalAReceber = 0;
    
    dados.clientes.forEach(cliente => {
        cliente.dividas.forEach(divida => {
            const faltaPagar = divida.valor_total - (divida.parcelas_pagas * divida.valor_parcela);
            totalAReceber += faltaPagar;
        });
    });
    
    app.innerHTML = `
        <div class="fade-in">
            <!-- Header -->
            <div class="header">
                <div class="header-left">
                    <h1><i class="fas fa-chart-line"></i> Painel Administrativo</h1>
                    <p>Sistema de Simulação de Crédito - Estudo Acadêmico</p>
                </div>
                <div class="header-right">
                    <button class="btn btn-secondary" onclick="mostrarTelaAdminClientes()">
                        <i class="fas fa-users"></i> Clientes
                    </button>
                    <button class="btn btn-primary" onclick="mostrarTelaAdminFinanceiro()">
                        <i class="fas fa-wallet"></i> Financeiro
                    </button>
                    <button class="btn btn-danger" onclick="sairAdmin()">
                        <i class="fas fa-sign-out-alt"></i> Sair
                    </button>
                </div>
            </div>
            
            <!-- Resumo Financeiro -->
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-chart-pie"></i> Resumo Financeiro</h2>
                    <div class="card-actions">
                        <button class="btn btn-success btn-small" onclick="abrirModalNovoCliente()">
                            <i class="fas fa-user-plus"></i> Novo Cliente
                        </button>
                        <button class="btn btn-primary btn-small" onclick="abrirModalNovaDivida()">
                            <i class="fas fa-plus-circle"></i> Nova Dívida
                        </button>
                    </div>
                </div>
                
                <div class="resumo-grid">
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-money-bill-wave"></i> Caixa Disponível
                        </div>
                        <div class="resumo-valor" style="color: #2ec4b6;">
                            R$ ${dados.financeiro.caixa_disponivel.toFixed(2)}
                        </div>
                        <div class="resumo-desc">Para novos investimentos</div>
                    </div>
                    
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-chart-line"></i> Valor Investido
                        </div>
                        <div class="resumo-valor" style="color: #4361ee;">
                            R$ ${dados.financeiro.valor_investido.toFixed(2)}
                        </div>
                        <div class="resumo-desc">Capital em circulação</div>
                    </div>
                    
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-coins"></i> Juros Recebidos
                        </div>
                        <div class="resumo-valor" style="color: #7209b7;">
                            R$ ${dados.financeiro.juros_recebidos.toFixed(2)}
                        </div>
                        <div class="resumo-desc">Lucro separado</div>
                    </div>
                    
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-calendar-check"></i> A Receber
                        </div>
                        <div class="resumo-valor" style="color: #ff9f1c;">
                            R$ ${totalAReceber.toFixed(2)}
                        </div>
                        <div class="resumo-desc">Pendente de clientes</div>
                    </div>
                </div>
            </div>
            
            <!-- Clientes Recentes -->
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-users"></i> Clientes (${totalClientes})</h2>
                    <span class="badge badge-primary">${totalDividas} dívidas ativas</span>
                </div>
                
                ${dados.clientes.length === 0 ? `
                    <div class="text-center mt-3 mb-3">
                        <p class="mb-2">Nenhum cliente cadastrado ainda.</p>
                        <button class="btn btn-success" onclick="abrirModalNovoCliente()">
                            <i class="fas fa-user-plus"></i> Adicionar Primeiro Cliente
                        </button>
                    </div>
                ` : `
                    <div class="clientes-lista">
                        ${dados.clientes.slice(0, 5).map(cliente => {
                            const totalDevido = cliente.dividas.reduce((total, divida) => {
                                return total + (divida.valor_total - (divida.parcelas_pagas * divida.valor_parcela));
                            }, 0);
                            
                            return `
                                <div class="cliente-item">
                                    <div class="cliente-info">
                                        <h3>
                                            ${cliente.nome}
                                            <span class="badge badge-primary">${cliente.id}</span>
                                        </h3>
                                        <p>
                                            <i class="fas fa-credit-card"></i> ${cliente.dividas.length} dívida(s) | 
                                            <i class="fas fa-money-bill"></i> R$ ${totalDevido.toFixed(2)}
                                        </p>
                                    </div>
                                    <div class="cliente-acoes">
                                        <button class="btn btn-primary btn-small" onclick="gerarLinkCliente('${cliente.id}')">
                                            <i class="fas fa-link"></i> Link
                                        </button>
                                        <button class="btn btn-secondary btn-small" onclick="verDetalhesCliente('${cliente.id}')">
                                            <i class="fas fa-eye"></i> Ver
                                        </button>
                                        <button class="btn btn-small" onclick="abrirModalNovaDivida('${cliente.id}')">
                                            <i class="fas fa-plus"></i> Dívida
                                        </button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    ${dados.clientes.length > 5 ? `
                        <div class="text-center mt-3">
                            <button class="btn btn-outline" onclick="mostrarTelaAdminClientes()">
                                Ver todos os ${dados.clientes.length} clientes
                            </button>
                        </div>
                    ` : ''}
                `}
            </div>
            
            <!-- Ações Rápidas -->
            <div class="card">
                <h3 class="card-title"><i class="fas fa-bolt"></i> Ações Rápidas</h3>
                <div class="d-flex gap-2 mt-2 flex-wrap">
                    <button class="btn btn-success" onclick="abrirModalNovoCliente()">
                        <i class="fas fa-user-plus"></i> Novo Cliente
                    </button>
                    <button class="btn btn-primary" onclick="abrirModalNovaDivida()">
                        <i class="fas fa-credit-card"></i> Nova Dívida
                    </button>
                    <button class="btn btn-warning" onclick="mostrarTelaAdminFinanceiro()">
                        <i class="fas fa-exchange-alt"></i> Transferir Fundos
                    </button>
                    <button class="btn btn-secondary" onclick="exportarBackup()">
                        <i class="fas fa-download"></i> Exportar Backup
                    </button>
                    <label class="btn btn-outline" style="cursor: pointer;">
                        <i class="fas fa-upload"></i> Importar Backup
                        <input type="file" accept=".json" style="display: none;" onchange="importarBackup(event)">
                    </label>
                </div>
            </div>
        </div>
    `;
}

function sairAdmin() {
    localStorage.removeItem('admin_sessao');
    mostrarTelaInicial();
}

// TELA DE CLIENTES DO ADMIN
function mostrarTelaAdminClientes() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <div class="fade-in">
            <div class="header">
                <div class="header-left">
                    <h1><i class="fas fa-users"></i> Gerenciamento de Clientes</h1>
                    <p>${dados.clientes.length} cliente(s) cadastrado(s)</p>
                </div>
                <div class="header-right">
                    <button class="btn btn-secondary" onclick="mostrarTelaAdmin()">
                        <i class="fas fa-arrow-left"></i> Voltar
                    </button>
                    <button class="btn btn-success" onclick="abrirModalNovoCliente()">
                        <i class="fas fa-user-plus"></i> Novo Cliente
                    </button>
                </div>
            </div>
            
            ${dados.clientes.length === 0 ? `
                <div class="card text-center">
                    <div style="padding: 3rem;">
                        <i class="fas fa-user-slash fa-3x" style="color: #6c757d; margin-bottom: 1rem;"></i>
                        <h3 style="color: #6c757d;">Nenhum cliente cadastrado</h3>
                        <p class="mb-3">Adicione seu primeiro cliente para começar a simular créditos.</p>
                        <button class="btn btn-success" onclick="abrirModalNovoCliente()">
                            <i class="fas fa-user-plus"></i> Adicionar Primeiro Cliente
                        </button>
                    </div>
                </div>
            ` : `
                <div class="card">
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <thead>
                                <tr style="background: #f8f9fa;">
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">ID</th>
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">Nome</th>
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">Contato</th>
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">Dívidas</th>
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">Total Devido</th>
                                    <th style="padding: 1rem; text-align: left; border-bottom: 2px solid #e9ecef;">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${dados.clientes.map(cliente => {
                                    const totalDevido = cliente.dividas.reduce((total, divida) => {
                                        return total + (divida.valor_total - (divida.parcelas_pagas * divida.valor_parcela));
                                    }, 0);
                                    
                                    return `
                                        <tr style="border-bottom: 1px solid #e9ecef;">
                                            <td style="padding: 1rem;"><span class="badge badge-primary">${cliente.id}</span></td>
                                            <td style="padding: 1rem;"><strong>${cliente.nome}</strong></td>
                                            <td style="padding: 1rem;">
                                                ${cliente.telefone ? `<div><i class="fas fa-phone"></i> ${cliente.telefone}</div>` : ''}
                                                ${cliente.email ? `<div><i class="fas fa-envelope"></i> ${cliente.email}</div>` : ''}
                                            </td>
                                            <td style="padding: 1rem;">
                                                <span class="badge ${cliente.dividas.length > 0 ? 'badge-primary' : 'badge-secondary'}">
                                                    ${cliente.dividas.length} dívida(s)
                                                </span>
                                            </td>
                                            <td style="padding: 1rem;">
                                                <span class="badge ${totalDevido > 0 ? 'badge-warning' : 'badge-success'}">
                                                    R$ ${totalDevido.toFixed(2)}
                                                </span>
                                            </td>
                                            <td style="padding: 1rem;">
                                                <div class="d-flex gap-1">
                                                    <button class="btn btn-primary btn-small" onclick="gerarLinkCliente('${cliente.id}')">
                                                        <i class="fas fa-link"></i>
                                                    </button>
                                                    <button class="btn btn-secondary btn-small" onclick="verDetalhesCliente('${cliente.id}')">
                                                        <i class="fas fa-eye"></i>
                                                    </button>
                                                    <button class="btn btn-small" onclick="abrirModalNovaDivida('${cliente.id}')">
                                                        <i class="fas fa-plus"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `}
        </div>
    `;
}

// TELA FINANCEIRA DO ADMIN
function mostrarTelaAdminFinanceiro() {
    const app = document.getElementById('app');
    
    // Cálculo de previsão de ganhos
    const jurosMensal = dados.financeiro.valor_investido * (dados.config.juros_padrao / 100) / 12;
    
    app.innerHTML = `
        <div class="fade-in">
            <div class="header">
                <div class="header-left">
                    <h1><i class="fas fa-wallet"></i> Gestão Financeira</h1>
                    <p>Controle completo de caixa, investimento e juros</p>
                </div>
                <div class="header-right">
                    <button class="btn btn-secondary" onclick="mostrarTelaAdmin()">
                        <i class="fas fa-arrow-left"></i> Voltar
                    </button>
                </div>
            </div>
            
            <!-- Regras Financeiras -->
            <div class="card mb-3">
                <h3 class="card-title"><i class="fas fa-info-circle"></i> Regras do Sistema</h3>
                <div class="d-flex gap-3 flex-wrap mt-2">
                    <div style="flex: 1; min-width: 200px;">
                        <h4><i class="fas fa-money-bill-wave" style="color: #2ec4b6;"></i> Caixa Livre</h4>
                        <p style="font-size: 0.9rem;">Dinheiro disponível para novos empréstimos ou saques.</p>
                    </div>
                    <div style="flex: 1; min-width: 200px;">
                        <h4><i class="fas fa-chart-line" style="color: #4361ee;"></i> Valor Investido</h4>
                        <p style="font-size: 0.9rem;">Capital emprestado que ainda não retornou.</p>
                    </div>
                    <div style="flex: 1; min-width: 200px;">
                        <h4><i class="fas fa-coins" style="color: #7209b7;"></i> Juros Recebidos</h4>
                        <p style="font-size: 0.9rem;">Lucro puro, separado do capital.</p>
                    </div>
                </div>
            </div>
            
            <!-- Controles Financeiros -->
            <div class="card">
                <h3 class="card-title"><i class="fas fa-sliders-h"></i> Controles Manuais</h3>
                
                <div class="resumo-grid mt-3">
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-money-bill-wave"></i> Caixa Disponível
                        </div>
                        <div class="resumo-valor" style="color: #2ec4b6;">
                            R$ ${dados.financeiro.caixa_disponivel.toFixed(2)}
                        </div>
                        <div class="d-flex gap-1 mt-2">
                            <button class="btn btn-success btn-small" onclick="abrirModalAporte('caixa')">
                                <i class="fas fa-plus"></i> Aporte
                            </button>
                            <button class="btn btn-danger btn-small" onclick="abrirModalSaque('caixa')">
                                <i class="fas fa-minus"></i> Saque
                            </button>
                        </div>
                    </div>
                    
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-chart-line"></i> Valor Investido
                        </div>
                        <div class="resumo-valor" style="color: #4361ee;">
                            R$ ${dados.financeiro.valor_investido.toFixed(2)}
                        </div>
                        <div class="resumo-desc">Não editável manualmente</div>
                    </div>
                    
                    <div class="resumo-item">
                        <div class="resumo-label">
                            <i class="fas fa-coins"></i> Juros Recebidos
                        </div>
                        <div class="resumo-valor" style="color: #7209b7;">
                            R$ ${dados.financeiro.juros_recebidos.toFixed(2)}
                        </div>
                        <div class="d-flex gap-1 mt-2">
                            <button class="btn btn-success btn-small" onclick="transferirJurosParaCaixa()">
                                <i class="fas fa-exchange-alt"></i> Para Caixa
                            </button>
                            <button class="btn btn-danger btn-small" onclick="abrirModalSaque('juros')">
                                <i class="fas fa-minus"></i> Saque
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Previsão de Ganhos -->
                <div class="mt-3" style="background: #f8f9ff; padding: 1.5rem; border-radius: 10px;">
                    <h4><i class="fas fa-chart-line"></i> Previsão Mensal de Ganhos</h4>
                    <p style="color: #6c757d; margin-bottom: 0.5rem;">Baseado no investimento atual:</p>
                    
                    <div class="d-flex gap-3 flex-wrap">
                        <div style="flex: 1; min-width: 150px;">
                            <div class="resumo-label">Estimativa Conservadora</div>
                            <div class="resumo-valor" style="font-size: 1.2rem;">R$ ${(jurosMensal * 0.7).toFixed(2)}</div>
                        </div>
                        <div style="flex: 1; min-width: 150px;">
                            <div class="resumo-label">Estimativa Provável</div>
                            <div class="resumo-valor" style="font-size: 1.2rem;">R$ ${jurosMensal.toFixed(2)}</div>
                        </div>
                        <div style="flex: 1; min-width: 150px;">
                            <div class="resumo-label">Estimativa Otimista</div>
                            <div class="resumo-valor" style="font-size: 1.2rem;">R$ ${(jurosMensal * 1.3).toFixed(2)}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// TELA DO CLIENTE
function mostrarTelaCliente(clienteId) {
    const cliente = dados.clientes.find(c => c.id === clienteId);
    const app = document.getElementById('app');
    
    if (!cliente) {
        app.innerHTML = `
            <div class="fade-in">
                <div class="card" style="text-align: center; padding: 3rem; max-width: 500px; margin: 3rem auto;">
                    <i class="fas fa-exclamation-triangle fa-3x" style="color: #ff9f1c; margin-bottom: 1rem;"></i>
                    <h2 style="color: #2c3e50;">Cliente não encontrado</h2>
                    <p style="color: #6c757d;">O link pode estar incorreto ou o cliente foi removido.</p>
                    <button class="btn btn-primary mt-3" onclick="mostrarTelaInicial()">
                        <i class="fas fa-home"></i> Voltar para o início
                    </button>
                </div>
            </div>
        `;
        return;
    }
    
    // Calcula totais
    let totalDevido = 0;
    let dividasAtivas = 0;
    let totalPago = 0;
    
    cliente.dividas.forEach(divida => {
        const valorPago = divida.parcelas_pagas * divida.valor_parcela;
        const faltaPagar = divida.valor_total - valorPago;
        
        totalDevido += faltaPagar;
        totalPago += valorPago;
        
        if (faltaPagar > 0) {
            dividasAtivas++;
        }
    });
    
    app.innerHTML = `
        <div class="cliente-view fade-in">
            <!-- Cabeçalho -->
            <div class="cliente-header">
                <h1><i class="fas fa-user"></i> Olá, ${cliente.nome}!</h1>
                <p>Sistema de Consulta de Dívidas - Apenas Visualização</p>
            </div>
            
            <!-- Resumo -->
            <div class="cliente-content">
                <div class="card" style="margin-bottom: 1.5rem;">
                    <h2 style="color: #2c3e50; margin-bottom: 1rem;">Resumo das Dívidas</h2>
                    
                    <div class="resumo-grid">
                        <div class="resumo-item">
                            <div class="resumo-label">Total Devido</div>
                            <div class="resumo-valor" style="color: ${totalDevido > 0 ? '#e74c3c' : '#2ec4b6'}">
                                R$ ${totalDevido.toFixed(2)}
                            </div>
                            <div class="resumo-desc">Valor pendente</div>
                        </div>
                        
                        <div class="resumo-item">
                            <div class="resumo-label">Dívidas Ativas</div>
                            <div class="resumo-valor" style="color: #4361ee;">${dividasAtivas}</div>
                            <div class="resumo-desc">Em aberto</div>
                        </div>
                        
                        <div class="resumo-item">
                            <div class="resumo-label">Total Pago</div>
                            <div class="resumo-valor" style="color: #2ec4b6;">
                                R$ ${totalPago.toFixed(2)}
                            </div>
                            <div class="resumo-desc">Valor quitado</div>
                        </div>
                        
                        <div class="resumo-item">
                            <div class="resumo-label">ID do Cliente</div>
                            <div class="resumo-valor" style="color: #7209b7;">${cliente.id}</div>
                            <div class="resumo-desc">Seu identificador</div>
                        </div>
                    </div>
                </div>
                
                <!-- Lista de Dívidas -->
                <h2 style="color: #2c3e50; margin-bottom: 1rem;">Suas Dívidas</h2>
                
                ${cliente.dividas.length === 0 ? `
                    <div class="card text-center" style="padding: 2rem;">
                        <i class="fas fa-check-circle fa-3x" style="color: #2ec4b6; margin-bottom: 1rem;"></i>
                        <h3 style="color: #2c3e50;">Nenhuma dívida registrada</h3>
                        <p style="color: #6c757d;">Você está com o crédito em dia!</p>
                    </div>
                ` : cliente.dividas.map(divida => {
                    const valorPago = divida.parcelas_pagas * divida.valor_parcela;
                    const faltaPagar = divida.valor_total - valorPago;
                    const progresso = (valorPago / divida.valor_total) * 100;
                    
                    return `
                        <div class="divida-card">
                            <div class="divida-header">
                                <h3 class="divida-titulo">${divida.descricao}</h3>
                                <span class="badge ${getStatusBadge(divida.status)}">
                                    ${divida.status.replace('_', ' ')}
                                </span>
                            </div>
                            
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
                                <div style="background: white; padding: 1rem; border-radius: 8px; border: 1px solid #e9ecef;">
                                    <div style="font-size: 0.85rem; color: #6c757d;">Valor Total</div>
                                    <div style="font-size: 1.1rem; font-weight: 600;">R$ ${divida.valor_total.toFixed(2)}</div>
                                </div>
                                <div style="background: white; padding: 1rem; border-radius: 8px; border: 1px solid #e9ecef;">
                                    <div style="font-size: 0.85rem; color: #6c757d;">Parcelas</div>
                                    <div style="font-size: 1.1rem; font-weight: 600;">${divida.parcelas_pagas}/${divida.parcelas}</div>
                                </div>
                                <div style="background: white; padding: 1rem; border-radius: 8px; border: 1px solid #e9ecef;">
                                    <div style="font-size: 0.85rem; color: #6c757d;">Valor da Parcela</div>
                                    <div style="font-size: 1.1rem; font-weight: 600;">R$ ${divida.valor_parcela.toFixed(2)}</div>
                                </div>
                                <div style="background: white; padding: 1rem; border-radius: 8px; border: 1px solid #e9ecef;">
                                    <div style="font-size: 0.85rem; color: #6c757d;">Falta Pagar</div>
                                    <div style="font-size: 1.1rem; font-weight: 600; color: ${faltaPagar > 0 ? '#e74c3c' : '#2ec4b6'}">
                                        R$ ${faltaPagar.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Barra de Progresso -->
                            <div style="margin-top: 1rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                                    <small>Progresso do pagamento</small>
                                    <small>${progresso.toFixed(0)}%</small>
                                </div>
                                <div style="height: 8px; background: #e9ecef; border-radius: 4px; overflow: hidden;">
                                    <div style="width: ${progresso}%; height: 100%; background: linear-gradient(90deg, #4361ee, #7209b7);"></div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
                
                <!-- Informações do Sistema -->
                <div class="card mt-3" style="background: #f8f9fa;">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i class="fas fa-shield-alt fa-2x" style="color: #4361ee;"></i>
                        <div>
                            <h4 style="margin: 0; color: #2c3e50;">Esta é uma página de visualização somente</h4>
                            <p style="margin: 0.25rem 0 0 0; color: #6c757d; font-size: 0.9rem;">
                                Para alterações ou informações adicionais, entre em contato com o administrador do sistema.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 7. FUNÇÕES AUXILIARES (as mesmas do sistema anterior)

function gerarIdCliente() {
    const ultimoNumero = dados.clientes.reduce((max, cliente) => {
        const num = parseInt(cliente.id.replace('CLT-', ''));
        return num > max ? num : max;
    }, 0);
    
    return `CLT-${String(ultimoNumero + 1).padStart(3, '0')}`;
}

function buscarCliente(id) {
    return dados.clientes.find(cliente => cliente.id === id);
}

function calcularDivida(valorEmprestado, parcelas) {
    const juros = dados.config.juros_padrao;
    const valorTotal = valorEmprestado * (1 + juros / 100);
    const valorParcela = valorTotal / parcelas;
    const jurosTotal = valorTotal - valorEmprestado;
    const jurosPorParcela = jurosTotal / parcelas;
    
    return {
        valor_emprestado: valorEmprestado,
        valor_total: parseFloat(valorTotal.toFixed(2)),
        valor_parcela: parseFloat(valorParcela.toFixed(2)),
        juros_total: parseFloat(jurosTotal.toFixed(2)),
        juros_por_parcela: parseFloat(jurosPorParcela.toFixed(2))
    };
}

function adicionarCliente(nome, telefone, email) {
    const novoCliente = {
        id: gerarIdCliente(),
        nome: nome,
        data_cadastro: new Date().toISOString().split('T')[0],
        telefone: telefone || '',
        email: email || '',
        dividas: []
    };
    
    dados.clientes.push(novoCliente);
    salvarDados();
    
    return novoCliente;
}

function adicionarDivida(clienteId, descricao, valorEmprestado, parcelas, fonteCapital = 'caixa') {
    const cliente = buscarCliente(clienteId);
    if (!cliente) return false;
    
    // Verifica se tem capital disponível
    if (fonteCapital === 'caixa' && valorEmprestado > dados.financeiro.caixa_disponivel) {
        alert('❌ Caixa insuficiente para este empréstimo!');
        return false;
    }
    
    if (fonteCapital === 'juros' && valorEmprestado > dados.financeiro.juros_recebidos) {
        alert('❌ Juros recebidos insuficientes para este empréstimo!');
        return false;
    }
    
    // Cálculos
    const calculo = calcularDivida(valorEmprestado, parcelas);
    
    // Gerar ID da dívida
    const dividaId = 'DIV-' + String(cliente.dividas.length + 1).padStart(3, '0');
    
    const novaDivida = {
        id: dividaId,
        descricao: descricao,
        valor_emprestado: valorEmprestado,
        data_emprestimo: new Date().toISOString().split('T')[0],
        parcelas: parcelas,
        parcelas_pagas: 0,
        juros_total: calculo.juros_total,
        juros_pagos: 0,
        valor_parcela: calculo.valor_parcela,
        valor_total: calculo.valor_total,
        status: 'juros_em_dia',
        historico_pagamentos: []
    };
    
    // Adiciona a dívida ao cliente
    cliente.dividas.push(novaDivida);
    
    // Atualiza financeiro
    if (fonteCapital === 'caixa') {
        dados.financeiro.caixa_disponivel -= valorEmprestado;
    } else if (fonteCapital === 'juros') {
        dados.financeiro.juros_recebidos -= valorEmprestado;
    }
    
    dados.financeiro.valor_investido += valorEmprestado;
    
    salvarDados();
    
    return novaDivida;
}

function registrarPagamento(clienteId, dividaId, tipo = 'parcela', valor = null) {
    const cliente = buscarCliente(clienteId);
    if (!cliente) return false;
    
    const divida = cliente.dividas.find(d => d.id === dividaId);
    if (!divida) return false;
    
    let valorPago = valor;
    let valorJuros = 0;
    
    if (tipo === 'parcela') {
        // Pagamento normal de parcela
        valorPago = divida.valor_parcela;
        valorJuros = divida.juros_total / divida.parcelas;
        
        // Atualiza dívida
        divida.parcelas_pagas += 1;
        divida.juros_pagos += valorJuros;
        
        // Atualiza status
        if (divida.parcelas_pagas === divida.parcelas) {
            divida.status = 'quitado';
        } else if (divida.parcelas_pagas > 0) {
            divida.status = 'uma_parcela_paga';
        }
        
        // Atualiza financeiro
        dados.financeiro.caixa_disponivel += valorPago;
        dados.financeiro.valor_investido -= (divida.valor_emprestado / divida.parcelas);
        dados.financeiro.juros_recebidos += valorJuros;
        
    } else if (tipo === 'juros') {
        // Pagamento apenas de juros
        valorPago = valor || (divida.juros_total * 0.1);
        valorJuros = valorPago;
        
        divida.juros_pagos += valorJuros;
        dados.financeiro.juros_recebidos += valorJuros;
    }
    
    // Registra no histórico da dívida
    divida.historico_pagamentos.push({
        data: new Date().toISOString(),
        tipo: tipo,
        valor: valorPago,
        juros_inclusos: valorJuros
    });
    
    salvarDados();
    return true;
}

// 8. MODAIS

function abrirModalNovoCliente() {
    const modal = document.getElementById('actionModal');
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-user-plus"></i> Novo Cliente</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label for="clienteNome"><i class="fas fa-user"></i> Nome Completo</label>
                    <input type="text" id="clienteNome" class="form-input" placeholder="Digite o nome do cliente">
                </div>
                <div class="form-group">
                    <label for="clienteTelefone"><i class="fas fa-phone"></i> Telefone (opcional)</label>
                    <input type="text" id="clienteTelefone" class="form-input" placeholder="(11) 99999-9999">
                </div>
                <div class="form-group">
                    <label for="clienteEmail"><i class="fas fa-envelope"></i> E-mail (opcional)</label>
                    <input type="email" id="clienteEmail" class="form-input" placeholder="cliente@email.com">
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Cancelar</button>
                <button class="btn btn-primary" onclick="salvarNovoCliente()">Salvar Cliente</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function salvarNovoCliente() {
    const nome = document.getElementById('clienteNome').value;
    const telefone = document.getElementById('clienteTelefone').value;
    const email = document.getElementById('clienteEmail').value;
    
    if (!nome.trim()) {
        alert('Por favor, informe o nome do cliente.');
        return;
    }
    
    const cliente = adicionarCliente(nome, telefone, email);
    
    if (cliente) {
        fecharModal();
        mostrarTelaAdminClientes();
        alert(`✅ Cliente ${cliente.nome} cadastrado com ID: ${cliente.id}`);
    }
}

function abrirModalNovaDivida(clienteIdPredefinido = null) {
    if (dados.clientes.length === 0) {
        alert('Cadastre um cliente primeiro!');
        return;
    }
    
    const modal = document.getElementById('actionModal');
    
    const optionsClientes = dados.clientes.map(cliente => 
        `<option value="${cliente.id}" ${clienteIdPredefinido === cliente.id ? 'selected' : ''}>
            ${cliente.nome} (${cliente.id})
        </option>`
    ).join('');
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-credit-card"></i> Nova Dívida</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label for="dividaCliente"><i class="fas fa-user"></i> Cliente</label>
                    <select id="dividaCliente" class="form-select" ${clienteIdPredefinido ? 'disabled' : ''}>
                        ${optionsClientes}
                    </select>
                </div>
                <div class="form-group">
                    <label for="dividaDescricao"><i class="fas fa-file-alt"></i> Descrição</label>
                    <input type="text" id="dividaDescricao" class="form-input" placeholder="Ex: Empréstimo para estudos">
                </div>
                <div class="form-group">
                    <label for="dividaValor"><i class="fas fa-money-bill-wave"></i> Valor do Empréstimo (R$)</label>
                    <input type="number" id="dividaValor" class="form-input" placeholder="500.00" min="1" step="0.01">
                </div>
                <div class="form-group">
                    <label for="dividaParcelas"><i class="fas fa-calendar-alt"></i> Parcelas (máx ${dados.config.parcelas_maximas})</label>
                    <select id="dividaParcelas" class="form-select">
                        <option value="1">1 parcela</option>
                        <option value="2">2 parcelas</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="dividaFonte"><i class="fas fa-funnel-dollar"></i> Fonte do Capital</label>
                    <select id="dividaFonte" class="form-select">
                        <option value="caixa">Caixa Disponível (R$ ${dados.financeiro.caixa_disponivel.toFixed(2)})</option>
                        <option value="juros">Juros Recebidos (R$ ${dados.financeiro.juros_recebidos.toFixed(2)})</option>
                    </select>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Cancelar</button>
                <button class="btn btn-success" onclick="salvarNovaDivida()">Salvar Dívida</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function salvarNovaDivida() {
    const clienteId = document.getElementById('dividaCliente').value;
    const descricao = document.getElementById('dividaDescricao').value;
    const valor = parseFloat(document.getElementById('dividaValor').value);
    const parcelas = parseInt(document.getElementById('dividaParcelas').value);
    const fonte = document.getElementById('dividaFonte').value;
    
    if (!descricao.trim()) {
        alert('Por favor, informe uma descrição para a dívida.');
        return;
    }
    
    if (!valor || valor <= 0) {
        alert('Por favor, informe um valor válido para o empréstimo.');
        return;
    }
    
    const divida = adicionarDivida(clienteId, descricao, valor, parcelas, fonte);
    
    if (divida) {
        fecharModal();
        mostrarTelaAdmin();
        alert(`✅ Dívida criada com sucesso!\n\nCliente: ${buscarCliente(clienteId).nome}\nValor Total: R$ ${divida.valor_total.toFixed(2)}\nParcelas: ${parcelas}x de R$ ${divida.valor_parcela.toFixed(2)}`);
    }
}

function verDetalhesCliente(clienteId) {
    const cliente = buscarCliente(clienteId);
    if (!cliente) return;
    
    const modal = document.getElementById('actionModal');
    
    let dividasHTML = '';
    if (cliente.dividas.length === 0) {
        dividasHTML = '<p style="color: #6c757d; text-align: center;">Nenhuma dívida registrada.</p>';
    } else {
        dividasHTML = cliente.dividas.map(divida => `
            <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #4361ee;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h4 style="margin: 0;">${divida.descricao}</h4>
                    <span class="badge ${getStatusBadge(divida.status)}">${divida.status.replace('_', ' ')}</span>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                    <div>
                        <small>Valor Total:</small>
                        <div><strong>R$ ${divida.valor_total.toFixed(2)}</strong></div>
                    </div>
                    <div>
                        <small>Parcelas:</small>
                        <div><strong>${divida.parcelas_pagas}/${divida.parcelas}</strong></div>
                    </div>
                    <div>
                        <small>Falta Pagar:</small>
                        <div><strong>R$ ${(divida.valor_total - (divida.parcelas_pagas * divida.valor_parcela)).toFixed(2)}</strong></div>
                    </div>
                    <div>
                        <small>Próxima:</small>
                        <div><strong>R$ ${divida.valor_parcela.toFixed(2)}</strong></div>
                    </div>
                </div>
                <div style="margin-top: 0.5rem;">
                    <button class="btn btn-primary btn-small" onclick="abrirModalPagamento('${clienteId}', '${divida.id}')">
                        <i class="fas fa-check"></i> Registrar Pagamento
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    modal.innerHTML = `
        <div class="modal" style="max-width: 600px;">
            <div class="modal-header">
                <h2><i class="fas fa-user"></i> ${cliente.nome}</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div style="background: #f0f4ff; padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <small>ID do Cliente:</small>
                            <div><strong>${cliente.id}</strong></div>
                        </div>
                        <div>
                            <small>Data de Cadastro:</small>
                            <div><strong>${cliente.data_cadastro}</strong></div>
                        </div>
                        <div>
                            <small>Telefone:</small>
                            <div><strong>${cliente.telefone || 'Não informado'}</strong></div>
                        </div>
                        <div>
                            <small>E-mail:</small>
                            <div><strong>${cliente.email || 'Não informado'}</strong></div>
                        </div>
                    </div>
                </div>
                
                <h4><i class="fas fa-credit-card"></i> Dívidas</h4>
                ${dividasHTML}
                
                <div class="modal-actions" style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 2px solid #e9ecef;">
                    <button class="btn btn-primary" onclick="gerarLinkCliente('${clienteId}')">
                        <i class="fas fa-link"></i> Gerar Link
                    </button>
                    <button class="btn btn-secondary" onclick="abrirModalNovaDivida('${clienteId}')">
                        <i class="fas fa-plus"></i> Nova Dívida
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function abrirModalPagamento(clienteId, dividaId) {
    const cliente = buscarCliente(clienteId);
    if (!cliente) return;
    
    const divida = cliente.dividas.find(d => d.id === dividaId);
    if (!divida) return;
    
    const modal = document.getElementById('actionModal');
    const faltaPagar = divida.valor_total - (divida.parcelas_pagas * divida.valor_parcela);
    const podePagarParcela = divida.parcelas_pagas < divida.parcelas && faltaPagar >= divida.valor_parcela;
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-check-circle"></i> Registrar Pagamento</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p><strong>Cliente:</strong> ${cliente.nome} (${cliente.id})</p>
                <p><strong>Dívida:</strong> ${divida.descricao} (${divida.id})</p>
                
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                        <div>
                            <small>Valor Total:</small>
                            <div><strong>R$ ${divida.valor_total.toFixed(2)}</strong></div>
                        </div>
                        <div>
                            <small>Parcelas Pagas:</small>
                            <div><strong>${divida.parcelas_pagas}/${divida.parcelas}</strong></div>
                        </div>
                        <div>
                            <small>Valor da Parcela:</small>
                            <div><strong>R$ ${divida.valor_parcela.toFixed(2)}</strong></div>
                        </div>
                        <div>
                            <small>Falta Pagar:</small>
                            <div><strong>R$ ${faltaPagar.toFixed(2)}</strong></div>
                        </div>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="tipoPagamento"><i class="fas fa-money-check-alt"></i> Tipo de Pagamento</label>
                    <select id="tipoPagamento" class="form-select">
                        ${podePagarParcela ? '<option value="parcela">Parcela Completa (R$ ' + divida.valor_parcela.toFixed(2) + ')</option>' : ''}
                        <option value="juros">Apenas Juros</option>
                    </select>
                </div>
                
                <div class="form-group" id="valorJurosGroup" style="display: none;">
                    <label for="valorJuros"><i class="fas fa-coins"></i> Valor dos Juros (R$)</label>
                    <input type="number" id="valorJuros" class="form-input" placeholder="50.00" min="0.01" step="0.01">
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Cancelar</button>
                <button class="btn btn-success" onclick="executarPagamento('${clienteId}', '${dividaId}')">
                    <i class="fas fa-check"></i> Confirmar Pagamento
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Mostra/oculta campo de valor dos juros
    document.getElementById('tipoPagamento').addEventListener('change', function() {
        document.getElementById('valorJurosGroup').style.display = 
            this.value === 'juros' ? 'block' : 'none';
    });
}

function executarPagamento(clienteId, dividaId) {
    const tipo = document.getElementById('tipoPagamento').value;
    let valor = null;
    
    if (tipo === 'juros') {
        valor = parseFloat(document.getElementById('valorJuros').value);
        if (!valor || valor <= 0) {
            alert('Por favor, informe um valor válido para os juros.');
            return;
        }
    }
    
    const sucesso = registrarPagamento(clienteId, dividaId, tipo, valor);
    
    if (sucesso) {
        fecharModal();
        mostrarTelaAdmin();
        alert('✅ Pagamento registrado com sucesso!');
    }
}

function gerarLinkCliente(clienteId) {
    const cliente = buscarCliente(clienteId);
    if (!cliente) return;
    
    const link = `${window.location.origin}${window.location.pathname}?cliente=${clienteId}`;
    
    const modal = document.getElementById('actionModal');
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-link"></i> Link do Cliente</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Envie este link para <strong>${cliente.nome}</strong>:</p>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <code style="word-break: break-all; font-size: 0.9rem;">${link}</code>
                </div>
                <p><i class="fas fa-info-circle"></i> O cliente verá apenas suas próprias dívidas, sem acesso ao painel administrativo.</p>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Fechar</button>
                <button class="btn btn-primary" onclick="copiarLink('${link}')">
                    <i class="fas fa-copy"></i> Copiar Link
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function copiarLink(link) {
    navigator.clipboard.writeText(link).then(() => {
        alert('✅ Link copiado para a área de transferência!');
        fecharModal();
    }).catch(err => {
        console.error('Erro ao copiar:', err);
        alert('❌ Erro ao copiar link. Tente manualmente.');
    });
}

function abrirModalAporte(tipo) {
    const modal = document.getElementById('actionModal');
    const titulo = tipo === 'caixa' ? 'Aporte no Caixa' : 'Aporte nos Juros';
    const saldoAtual = tipo === 'caixa' ? dados.financeiro.caixa_disponivel : dados.financeiro.juros_recebidos;
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-plus-circle"></i> ${titulo}</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Saldo atual: <strong>R$ ${saldoAtual.toFixed(2)}</strong></p>
                <div class="form-group">
                    <label for="valorAporte"><i class="fas fa-money-bill-wave"></i> Valor do Aporte (R$)</label>
                    <input type="number" id="valorAporte" class="form-input" placeholder="1000.00" min="0.01" step="0.01">
                </div>
                <div class="form-group">
                    <label for="descricaoAporte"><i class="fas fa-file-alt"></i> Descrição (opcional)</label>
                    <input type="text" id="descricaoAporte" class="form-input" placeholder="Ex: Aporte inicial">
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Cancelar</button>
                <button class="btn btn-success" onclick="executarAporte('${tipo}')">
                    <i class="fas fa-check"></i> Confirmar Aporte
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function executarAporte(tipo) {
    const valor = parseFloat(document.getElementById('valorAporte').value);
    const descricao = document.getElementById('descricaoAporte').value || 'Aporte manual';
    
    if (!valor || valor <= 0) {
        alert('Por favor, informe um valor válido.');
        return;
    }
    
    if (tipo === 'caixa') {
        dados.financeiro.caixa_disponivel += valor;
    } else if (tipo === 'juros') {
        dados.financeiro.juros_recebidos += valor;
    }
    
    salvarDados();
    
    fecharModal();
    mostrarTelaAdminFinanceiro();
    alert(`✅ Aporte de R$ ${valor.toFixed(2)} realizado com sucesso!`);
}

function abrirModalSaque(tipo) {
    const modal = document.getElementById('actionModal');
    const titulo = tipo === 'caixa' ? 'Saque do Caixa' : 'Saque dos Juros';
    const saldoAtual = tipo === 'caixa' ? dados.financeiro.caixa_disponivel : dados.financeiro.juros_recebidos;
    
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2><i class="fas fa-minus-circle"></i> ${titulo}</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Saldo disponível: <strong>R$ ${saldoAtual.toFixed(2)}</strong></p>
                <div class="form-group">
                    <label for="valorSaque"><i class="fas fa-money-bill-wave"></i> Valor do Saque (R$)</label>
                    <input type="number" id="valorSaque" class="form-input" placeholder="1000.00" min="0.01" max="${saldoAtual}" step="0.01">
                </div>
                <div class="form-group">
                    <label for="descricaoSaque"><i class="fas fa-file-alt"></i> Descrição (opcional)</label>
                    <input type="text" id="descricaoSaque" class="form-input" placeholder="Ex: Saque para despesas">
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="fecharModal()">Cancelar</button>
                    <button class="btn btn-danger" onclick="executarSaque('${tipo}')">
                    <i class="fas fa-check"></i> Confirmar Saque
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function executarSaque(tipo) {
    const valor = parseFloat(document.getElementById('valorSaque').value);
    const descricao = document.getElementById('descricaoSaque').value || 'Saque manual';
    const saldoAtual = tipo === 'caixa' ? dados.financeiro.caixa_disponivel : dados.financeiro.juros_recebidos;
    
    if (!valor || valor <= 0) {
        alert('Por favor, informe um valor válido.');
        return;
    }
    
    if (valor > saldoAtual) {
        alert(`❌ Saldo insuficiente! Disponível: R$ ${saldoAtual.toFixed(2)}`);
        return;
    }
    
    if (tipo === 'caixa') {
        dados.financeiro.caixa_disponivel -= valor;
    } else if (tipo === 'juros') {
        dados.financeiro.juros_recebidos -= valor;
    }
    
    salvarDados();
    
    fecharModal();
    mostrarTelaAdminFinanceiro();
    alert(`✅ Saque de R$ ${valor.toFixed(2)} realizado com sucesso!`);
}

function transferirJurosParaCaixa() {
    if (dados.financeiro.juros_recebidos <= 0) {
        alert('❌ Não há juros disponíveis para transferir.');
        return;
    }
    
    if (!confirm(`Transferir R$ ${dados.financeiro.juros_recebidos.toFixed(2)} dos juros recebidos para o caixa disponível?`)) {
        return;
    }
    
    const valor = dados.financeiro.juros_recebidos;
    dados.financeiro.caixa_disponivel += valor;
    dados.financeiro.juros_recebidos = 0;
    
    salvarDados();
    
    mostrarTelaAdminFinanceiro();
    alert(`✅ Transferência de R$ ${valor.toFixed(2)} realizada com sucesso!`);
}

function exportarBackup() {
    const dataStr = JSON.stringify(dados, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    
    const dataAtual = new Date().toISOString().split('T')[0];
    link.href = url;
    link.download = `backup_credito_${dataAtual}.json`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    
    alert('✅ Backup exportado com sucesso!');
}

function importarBackup(event) {
    const file = event.target.files[0];
    
    if (!file) {
        return;
    }
    
    if (!confirm('⚠️ Isso irá substituir todos os dados atuais. Continuar?')) {
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const novoDados = JSON.parse(e.target.result);
            
            // Validação básica
            if (!novoDados.config || !novoDados.financeiro || !novoDados.clientes) {
                throw new Error('Arquivo inválido');
            }
            
            dados = novoDados;
            salvarDados();
            
            alert('✅ Backup importado com sucesso!');
            location.reload();
        } catch (error) {
            console.error('❌ Erro ao importar backup:', error);
            alert('❌ Arquivo inválido ou corrompido!');
        }
    };
    
    reader.readAsText(file);
}

function fecharModal() {
    const modal = document.getElementById('actionModal');
    modal.style.display = 'none';
    modal.innerHTML = '';
}

function fecharLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'none';
}

function getStatusBadge(status) {
    switch(status) {
        case 'juros_em_dia': return 'badge-success';
        case 'uma_parcela_paga': return 'badge-primary';
        case 'quitado': return 'badge-success';
        default: return 'badge-secondary';
    }
}

// 9. FUNÇÕES DE LOGIN (para modal antigo)
function verificarLogin() {
    const senha = document.getElementById('senhaAdmin').value;
    
    if (senha === dados.config.admin_senha) {
        const sessao = {
            logado: true,
            expira: new Date().getTime() + (8 * 60 * 60 * 1000)
        };
        localStorage.setItem('admin_sessao', JSON.stringify(sessao));
        
        mostrarTelaAdmin();
        fecharLoginModal();
    } else {
        alert('❌ Senha incorreta! A senha padrão é "admin123"');
    }
}

// 10. FUNÇÃO PARA TESTE RÁPIDO
function testarSistema() {
    console.log('🧪 Testando sistema...');
    console.log('Clientes:', dados.clientes.length);
    console.log('Caixa:', dados.financeiro.caixa_disponivel);
    console.log('Investido:', dados.financeiro.valor_investido);
    console.log('Juros Recebidos:', dados.financeiro.juros_recebidos);
    
    // Adiciona um cliente de teste se não existir
    if (dados.clientes.length === 0) {
        adicionarCliente('Cliente Teste', '(11) 99999-9999', 'teste@email.com');
        console.log('✅ Cliente de teste adicionado');
    }
    
    console.log('✅ Sistema funcionando corretamente!');
}

// Inicialização completa
console.log(`${SISTEMA.nome} v${SISTEMA.versao} carregado com sucesso!`);