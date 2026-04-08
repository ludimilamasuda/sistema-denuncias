# Sistema de Denúncias Anônimas - Cidadão Seguro

Este é um projeto acadêmico desenvolvido para a disciplina de Engenharia de Software III, com o objetivo de criar uma interface funcional e intuitiva para o envio de denúncias anônimas, garantindo a segurança e o sigilo do cidadão.

## Objetivo do Projeto
Permitir que cidadãos façam denúncias de irregularidades e crimes com segurança, sem a necessidade de identificação, de forma organizada e responsável, facilitando o encaminhamento para os órgãos competentes.

---

## Funcionalidades Implementadas

### 1. Categorização Inteligente (Exercício 1)
As denúncias são organizadas em quatro grandes grupos, com subcategorias específicas para facilitar a triagem:
* **Segurança e Violência:** Incluindo maus-tratos a animais, violência doméstica, furtos, etc.
* **Direitos e Conduta:** Assédio, bullying, discriminação e direitos humanos.
* **Meio Ambiente e Bem-Estar:** Crimes ambientais e perturbação do sossego.
* **Cidade e Serviços:** Infraestrutura, transporte e irregularidades escolares.

### 2. Geolocalização (Exercício 2)
Campos específicos para coleta de dados geográficos do incidente:
* Bairro
* Rua / Logradouro
* Ponto de Referência

### 3. Evidências Digitais (Exercício 3)
Interface preparada para o upload simulado de arquivos que comprovem a denúncia:
* Imagens (JPG, PNG)
* Vídeos (MP4)
* Documentos (PDF, DOCX)

### 4. Protocolo Automático (Exercício 4)
Geração de um número de protocolo único via JavaScript (`DEN-XXXXXXXX`) após o envio de cada relato, permitindo o anonimato sem perder o rastreio.

### 5. Acompanhamento de Status (Exercício 5)
Módulo de consulta onde o usuário pode verificar em qual etapa sua denúncia se encontra (Recebida, Em Análise, Encaminhada ou Concluída).

---

## Design e Identidade Visual
A interface foi construída utilizando a biblioteca **Tailwind CSS**, focando em uma paleta de cores que transmite:
* **Azul Marinho (#0a192f):** Confiança, autoridade e seriedade institucional.
* **Dourado (#c5a059):** Importância das ações e destaque para elementos de conversão.
* **Minimalismo:** Layout limpo para reduzir o estresse do usuário no momento do relato.

---

## Tecnologias Utilizadas
* **HTML5:** Estruturação semântica.
* **CSS3 (Tailwind CSS):** Estilização responsiva e moderna.
* **JavaScript (ES6+):** Lógica de manipulação de DOM, geração de protocolos e simulador de banco de dados (localStorage).
* **FontAwesome:** Iconografia para melhor acessibilidade visual.

---

## Como executar o projeto
1. Clone o repositório:
   ```bash
   git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
