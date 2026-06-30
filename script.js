document.addEventListener('DOMContentLoaded', () => {
            const bugsData = [
                {
                    id: 'mariner1',
                    year: 1962,
                    name: 'Mariner 1',
                    story: 'A sonda espacial Mariner 1 da NASA, destinada a sobrevoar Vênus, foi destruída minutos após o lançamento. A causa foi um erro de transcrição no software de orientação: um simples hífen foi omitido em uma equação matemática, transformando-a em um comando de voo incorreto.',
                    impact: 'Perda da espaçonave, com um custo de cerca de $18.5 milhões na época (mais de $150 milhões hoje).',
                    lesson: 'A importância da revisão de código e da validação de dados de entrada. Um pequeno erro de sintaxe pode ter consequências catastróficas.',
                    type: 'Erro de Sintaxe/Tipo'
                },
                {
                    id: 'therac25',
                    year: 1985,
                    name: 'Therac-25',
                    story: 'A máquina de radioterapia Therac-25 causou acidentes graves devido a um bug de software. Uma "race condition" (condição de corrida) permitia que, sob certas circunstâncias, a máquina administrasse doses de radiação massivas, centenas de vezes maiores que o pretendido, sem qualquer indicação de erro no sistema.',
                    impact: 'Pelo menos 6 acidentes documentados, resultando em mortes e lesões graves por superexposição à radiação.',
                    lesson: 'A criticidade do design de software em sistemas de segurança, a necessidade de testes exaustivos para condições de corrida e a importância de não remover intertravamentos de hardware.',
                    type: 'Race Condition'
                },
                {
                    id: 'att',
                    year: 1990,
                    name: 'Pane na AT&T',
                    story: 'Uma única linha de código errada em uma atualização de software para os switches da AT&T causou um efeito cascata que derrubou a rede de longa distância da empresa por 9 horas. Um comando "break" mal colocado em um laço "switch" em linguagem C foi o culpado.',
                    impact: '75 milhões de chamadas perdidas e um enorme prejuízo financeiro e de reputação para a AT&T.',
                    lesson: 'Bugs em sistemas distribuídos complexos podem ter efeitos em cascata. A importância de testes de regressão rigorosos e implantações graduais (canary releases).',
                    type: 'Erro de Lógica'
                },
                {
                    id: 'pentium',
                    year: 1994,
                    name: 'Bug do Pentium FDIV',
                    story: 'A Intel lançou seu processador Pentium com uma falha na unidade de ponto flutuante. O bug, conhecido como FDIV, causava erros em certas operações de divisão. A Intel inicialmente minimizou o problema, mas a pressão pública e acadêmica forçou um recall massivo.',
                    impact: 'Custo de recall de $475 milhões para a Intel e um grande dano à sua imagem de marca.',
                    lesson: 'A transparência com os consumidores é crucial. Mesmo bugs de hardware "raros" podem se tornar grandes problemas em um mercado de massa.',
                    type: 'Erro de Hardware/Cálculo'
                },
                {
                    id: 'ariane5',
                    year: 1996,
                    name: 'Foguete Ariane 5',
                    story: 'O voo inaugural do foguete Ariane 5 terminou em uma explosão 40 segundos após o lançamento. A causa foi uma falha de software: o sistema de orientação tentou converter um número de ponto flutuante de 64 bits (velocidade horizontal) em um inteiro de 16 bits. O número era grande demais, causando um overflow que travou o sistema.',
                    impact: 'Perda do foguete e de sua carga, um prejuízo de mais de $370 milhões.',
                    lesson: 'Reutilizar código de sistemas antigos (o software era do Ariane 4) sem testes completos para as novas condições é perigoso. A importância de tratar exceções de conversão de dados.',
                    type: 'Erro de Conversão de Dados'
                },
                {
                    id: 'mars-orbiter',
                    year: 1999,
                    name: 'Mars Climate Orbiter',
                    story: 'A sonda da NASA foi perdida ao chegar em Marte porque duas equipes de engenharia usaram unidades de medida diferentes. O software da Lockheed Martin calculava a força em libras, enquanto o sistema do Jet Propulsion Laboratory (JPL) da NASA esperava os dados em newtons. A discrepância fez a sonda entrar na atmosfera marciana em uma altitude muito baixa e se desintegrar.',
                    impact: 'Perda da missão de $125 milhões.',
                    lesson: 'A importância de definir e verificar interfaces claras entre diferentes componentes e equipes de um projeto. A consistência de unidades é fundamental.',
                    type: 'Erro de Especificação/Unidade'
                },
                 {
                    id: 'knight-capital',
                    year: 2012,
                    name: 'Knight Capital',
                    story: 'Um erro na implantação de um novo software de negociação algorítmica causou um caos em Wall Street. O sistema começou a comprar e vender ações descontroladamente, executando milhões de ordens erradas em 45 minutos. O código antigo, que deveria ter sido removido, foi reativado acidentalmente.',
                    impact: 'A empresa perdeu $440 milhões em menos de uma hora e quase foi à falência.',
                    lesson: 'A automação em alta velocidade amplifica o impacto dos bugs. A importância de processos de implantação (deployment) e rollback robustos e testados.',
                    type: 'Erro de Implantação'
                }
            ];

            const timelineContainer = document.getElementById('timeline-events');
            const detailsContainer = document.getElementById('bug-details');
            const chartCanvas = document.getElementById('bugTypesChart');

            function renderTimeline() {
                bugsData.sort((a, b) => a.year - b.year).forEach(bug => {
                    const eventEl = document.createElement('div');
                    eventEl.className = 'timeline-item flex flex-col items-center p-2 rounded-lg';
                    eventEl.dataset.id = bug.id;
                    eventEl.innerHTML = `
                        <span class="font-bold text-sm">${bug.name}</span>
                        <span class="text-xs">${bug.year}</span>
                    `;
                    eventEl.addEventListener('click', () => {
                        displayBugDetails(bug.id);
                        document.querySelectorAll('.timeline-item').forEach(item => item.classList.remove('active'));
                        eventEl.classList.add('active');
                    });
                    timelineContainer.appendChild(eventEl);
                });
            }

            function displayBugDetails(bugId) {
                const bug = bugsData.find(b => b.id === bugId);
                if (!bug) return;

                detailsContainer.innerHTML = `
                    <div class="content-fade-in">
                        <h3 class="text-2xl font-bold text-[#4A4A4A] mb-3">${bug.name} (${bug.year})</h3>
                        <div class="space-y-4 text-[#4A4A4A]">
                            <div>
                                <h4 class="font-bold mb-1">A História:</h4>
                                <p class="text-[#6A6A6A]">${bug.story}</p>
                            </div>
                            <div>
                                <h4 class="font-bold mb-1">O Impacto:</h4>
                                <p class="text-[#6A6A6A]">${bug.impact}</p>
                            </div>
                             <div>
                                <h4 class="font-bold mb-1">A Lição Aprendida:</h4>
                                <p class="text-[#6A6A6A]">${bug.lesson}</p>
                            </div>
                        </div>
                    </div>
                `;
            }

            function renderBugChart() {
                const typeCounts = bugsData.reduce((acc, bug) => {
                    acc[bug.type] = (acc[bug.type] || 0) + 1;
                    return acc;
                }, {});

                const labels = Object.keys(typeCounts);
                const data = Object.values(typeCounts);

                new Chart(chartCanvas, {
                    type: 'doughnut',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: 'Tipos de Bug',
                            data: data,
                            backgroundColor: [
                                '#D6A38B', '#8E8D8A', '#4A5759', '#B0C4B1',
                                '#587B7F', '#A99985', '#C4B7A6'
                            ],
                            borderColor: '#FDFBF8',
                            borderWidth: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    boxWidth: 15,
                                    padding: 20,
                                    font: {
                                        size: 12
                                    }
                                }
                            }
                        }
                    }
                });
            }

            renderTimeline();
            renderBugChart();
            
            const firstBugItem = document.querySelector('.timeline-item');
            if(firstBugItem) {
                firstBugItem.classList.add('active');
                displayBugDetails(firstBugItem.dataset.id);
            }
        });