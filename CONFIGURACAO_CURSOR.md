# Configuração do MCP Confluence no Cursor

## ✅ MCP Criado com Sucesso!

O MCP do Confluence foi criado e compilado com sucesso. Agora você precisa configurá-lo no Cursor.

## 🔧 Passos para Configurar no Cursor

### 1. Abrir Configurações do Cursor
- Pressione `Cmd + ,` (Mac) ou `Ctrl + ,` (Windows/Linux)
- Ou vá em **Cursor > Preferences** (Mac) / **File > Preferences** (Windows/Linux)

### 2. Localizar Configurações MCP
- Na barra de pesquisa, digite "MCP" ou "Model Context Protocol"
- Procure por uma seção chamada "MCP Servers" ou similar

### 3. Adicionar Configuração
Adicione a seguinte configuração JSON:

```json
{
  "mcpServers": {
    "confluence": {
      "command": "node",
      "args": ["/Users/kaique/Desktop/claro/mcp-confluence/dist/index.js"],
      "env": {
        "CONFLUENCE_DOMAIN": "https://clarodigital.atlassian.net",
        "CONFLUENCE_API_TOKEN": "SEU_TOKEN_AQUI",
        "CONFLUENCE_EMAIL": "seu-email@clarodigital.com"
      }
    }
  }
}
```

### 4. Substituir Email
**IMPORTANTE**: Substitua `"seu-email@clarodigital.com"` pelo seu email real da Claro Digital.

### 5. Reiniciar Cursor
- Feche e abra o Cursor novamente para que as configurações sejam aplicadas

## 🛠️ Ferramentas Disponíveis

Após a configuração, você poderá usar estas ferramentas:

- **list_spaces**: Lista todos os espaços do Confluence
- **get_pages**: Busca páginas (opcionalmente por espaço)
- **get_page**: Busca uma página específica pelo ID
- **search_pages**: Pesquisa páginas por texto
- **create_page**: Cria uma nova página
- **update_page**: Atualiza uma página existente
- **delete_page**: Deleta uma página
- **get_page_content**: Busca apenas o conteúdo de uma página

## 🧪 Testando

Após a configuração, você pode testar fazendo perguntas como:

- "Liste todos os espaços do Confluence"
- "Busque páginas sobre documentação"
- "Crie uma nova página de teste"

## 📁 Estrutura do Projeto

```
mcp-confluence/
├── src/                    # Código fonte TypeScript
├── dist/                   # Código compilado JavaScript
├── .env                    # Variáveis de ambiente (criado)
├── cursor-config.json      # Configuração para o Cursor
├── CONFIGURACAO_CURSOR.md  # Este arquivo
└── README.md              # Documentação completa
```

## 🔒 Segurança

- O arquivo `.env` está no `.gitignore` para proteger suas credenciais
- O token da API está configurado nas variáveis de ambiente
- Nunca commite o arquivo `.env` no repositório

## ❓ Suporte

Se encontrar problemas:
1. Verifique se o caminho no `args` está correto
2. Confirme se o email foi substituído pelo seu email real
3. Verifique se o token da API está válido
4. Reinicie o Cursor após as configurações
