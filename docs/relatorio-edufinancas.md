# Relatório do Projeto EduFinanças e Pesquisa de Avaliação

## 1. Sobre o Aplicativo

O **EduFinanças** é uma plataforma web simples desenvolvida em **TypeScript**, **React** e **SQLite** com o objetivo de ajudar iniciantes em finanças pessoais a controlar seus gastos do dia a dia sem complicação.

A ideia central do sistema é evitar telas poluídas e termos técnicos difíceis, oferecendo apenas o essencial para quem está começando:
- **Cadastro e Login com JWT:** cada usuário tem sua conta própria com os lançamentos isolados.
- **Resumo imediato no topo:** exibe total de entradas, total de gastos e o saldo atual.
- **Registro rápido:** formulário direto para lançar um gasto ou entrada com descrição, valor, categoria e data.
- **Acompanhamento de gastos:** listagem dos lançamentos com filtro por categoria, opção de remover e um painel que soma automaticamente quanto foi gasto em cada categoria.

---

## 2. Pesquisa Informal de Avaliação do App (10 Perguntas)

Para validar se o **EduFinanças** realmente funciona bem para iniciantes, foi feita uma pesquisa informal com **6 pessoas** depois de testarem a plataforma por alguns minutos.

Abaixo estão as **10 perguntas** aplicadas e as respostas informais coletadas:

### Pergunta 1: O que você achou do visual do app? Achou bonito?
- **Lucas:** *"Achei bem limpo mano, não tem aquele monte de coisa piscando na tela."*
- **Mariana:** *"Simples e bonitinho, as cores são calmas e dá pra ler tudo de boa."*
- **Pedro Henrique:** *"Bem direto, parece um painel organizado, só podia ter um modo escuro depois."*
- **Camila:** *"Achei bonito sim, bem leve, não cansa a vista."*
- **Rafael:** *"Gostei, bem clean. Melhor que app cheio de propaganda."*
- **Juliana:** *"Achei bem ok e arrumadinho, só mudaria talvez uns ícones pra ficar mais daora."*

### Pergunta 2: Foi fácil de entender logo de cara pra que serve cada coisa?
- **Lucas:** *"Sim, bati o olho e já vi que em cima é o saldo e embaixo registra."*
- **Mariana:** *"Muito fácil, não precisei de tutorial nem nada."*
- **Pedro Henrique:** *"Tranquilo demais, tá tudo bem óbvio."*
- **Camila:** *"Sim! Até quem nunca mexeu nisso entende na hora."*
- **Rafael:** *"De boa total, bem intuitivo."*
- **Juliana:** *"Entendi tudo rápido, só na primeira vez olhei rápido onde mudava de Gasto pra Entrada."*

### Pergunta 3: Você achou fácil registrar um gasto ou uma entrada?
- **Lucas:** *"Rápido demais, em 5 segundos já botei o almoço lá."*
- **Mariana:** *"Super de boa, só digitar o nome e o valor e apertar registrar."*
- **Pedro Henrique:** *"Bem rápido, botei o que entrou de freela e os gastos da semana em menos de um minuto."*
- **Camila:** *"Achei bem prático, não pede um milhão de campos."*
- **Rafael:** *"Fácil demais, sem enrolação."*
- **Juliana:** *"Bem fácil, fiz uns 4 testes aqui rapidinho."*

### Pergunta 4: Os cards de Entradas, Gastos e Saldo no topo ajudaram a visualizar sua situação?
- **Lucas:** *"Demais, já bate o olho no verde e no vermelho e sabe se tá sobrando."*
- **Mariana:** *"Ajudou muito, é a primeira coisa que eu olho."*
- **Pedro Henrique:** *"Eu sempre me perdia com o dinheiro que entrava de freela e os gastos da semana, aí jogando tudo lá eu sei na hora quanto ainda posso gastar sem apertar."*
- **Camila:** *"Com certeza, fica bem claro quanto entrou e quanto saiu."*
- **Rafael:** *"Sim, bem objetivo."*
- **Juliana:** *"Gostei bastante, dá uma noção rápida."*

### Pergunta 5: O painel de "Gastos por categoria" foi útil para você?
- **Lucas:** *"Muito, vi logo que alimentação tava comendo meu dinheiro todo."*
- **Mariana:** *"Sim! É bom pra ver onde tá indo mais grana."*
- **Pedro Henrique:** *"Foi sim, ajuda a acordar pra realidade kkk."*
- **Camila:** *"Achei útil, só queria que tivesse uma barrinha ou gráfico simples junto."*
- **Rafael:** *"Bastante, principalmente pra separar uber e comida."*
- **Juliana:** *"Sim, ficou bem fácil de somar tudo sem fazer conta."*

### Pergunta 6: O filtro por categoria e a opção de remover funcionaram bem quando você testou?
- **Lucas:** *"Sim, filtrei só Transporte e apareceu certinho, e apaguei um teste sem erro."*
- **Mariana:** *"Funcionou de boa, bem rápido."*
- **Pedro Henrique:** *"Sim, só senti falta de um botãozinho de editar pra não ter que apagar e fazer de novo."*
- **Camila:** *"Tudo certinho, clicou em remover já atualiza o saldo na hora."*
- **Rafael:** *"Funcionou bem, só achei que podia pedir confirmação antes de apagar."*
- **Juliana:** *"Deu certo sim, bem prático."*

### Pergunta 7: Você sentiu falta de alguma funcionalidade básica para iniciantes?
- **Lucas:** *"Poder editar um lançamento se eu errar o valor."*
- **Mariana:** *"Um lugarzinho com dicas rápidas de como guardar dinheiro."*
- **Pedro Henrique:** *"Filtrar por mês, tipo ver só o que gastei em novembro ou dezembro."*
- **Camila:** *"Um gráfico de pizza simples pra ver as categorias visualmente."*
- **Rafael:** *"Colocar um limite de gasto por mês e avisar se passar."*
- **Juliana:** *"Poder criar categoria própria além das que já vêm prontas."*

### Pergunta 8: O que você menos gostou ou achou que dá pra melhorar?
- **Lucas:** *"Não ter edição direta na linha da tabela."*
- **Mariana:** *"Acho que faltou um pouco mais de detalhe visual no saldo, tipo se ficar negativo."*
- **Pedro Henrique:** *"Só falta o filtro por mês mesmo e um dark mode."*
- **Camila:** *"Apagar direto sem perguntar 'tem certeza?' pode fazer clicar sem querer."*
- **Rafael:** *"As categorias são fixas, podia deixar digitar uma nova."*
- **Juliana:** *"No celular a tabela fica meio apertadinha, mas dá pra usar."*

### Pergunta 9: Você usaria o EduFinanças no dia a dia no lugar de bloco de notas ou planilha?
- **Lucas:** *"Usaria fácil, muito melhor que bloco de notas."*
- **Mariana:** *"Com certeza, planilha eu sempre abandono na primeira semana."*
- **Pedro Henrique:** *"Sim, principalmente se tiver no celular."*
- **Camila:** *"Usaria sim, porque é rápido de abrir e anotar."*
- **Rafael:** *"Sim, já resolve o básico que eu preciso."*
- **Juliana:** *"Sim, bem mais prático que anotar no WhatsApp pra mim mesma kkk."*

### Pergunta 10: Que nota de 0 a 10 você daria para o app hoje e qual sugestão final deixaria?
- **Lucas:** *"Nota 8,5. Só botar o botão de editar que fica 10."*
- **Mariana:** *"Nota 9! Muito bom pra quem tá começando, colocaria umas dicas curtas."*
- **Pedro Henrique:** *"Nota 8. Bota filtro por mês e modo escuro que fica perfeito."*
- **Camila:** *"Nota 8,5. Coloca confirmação ao excluir e um gráfico simples."*
- **Rafael:** *"Nota 9. Faltou só poder definir um limite de gasto."*
- **Juliana:** *"Nota 8,5. Gostei muito da simplicidade, só melhorar o visual no celular."*

---

## 3. Resumo dos Resultados

- **Média geral de avaliação:** **8,6 / 10** entre os 6 entrevistados.
- **Pontos fortes mais citados:**
  - Visual limpo, leve e sem poluição (6/6 aprovaram).
  - Facilidade para registrar entradas/gastos em poucos segundos (6/6).
  - Resumo do saldo no topo e soma automática por categoria (6/6 acharam úteis).
  - **100% dos entrevistados** disseram que usariam o app no lugar de planilhas ou bloco de notas.
- **Principais sugestões de melhoria levantadas:**
  1. Botão de **editar lançamento** (sem precisar excluir e cadastrar de novo).
  2. **Confirmação antes de excluir** um registro.
  3. **Filtro por mês** e **limite/meta de gasto** por categoria.
  4. **Gráfico simples** de gastos e **modo escuro**.
  5. **Categorias personalizadas** e uma área curta de **dicas para iniciantes**.
