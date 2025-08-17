# 🚀 Como Subir no GitHub

## Passos para Publicar no GitHub

### 1. Criar Repositório no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em **"New repository"** ou **"+" > "New repository"**
3. Configure o repositório:
   - **Repository name**: `mcp-confluence` (ou outro nome de sua preferência)
   - **Description**: `MCP Server para integração com Confluence da Claro Digital`
   - **Visibility**: Private (recomendado) ou Public
   - **NÃO** marque "Add a README file" (já temos um)
   - **NÃO** marque "Add .gitignore" (já temos um)
   - **NÃO** marque "Choose a license" (já temos MIT no package.json)

### 2. Conectar Repositório Local ao GitHub
Após criar o repositório, execute estes comandos:

```bash
# Adicionar o remote do GitHub (substitua USERNAME pelo seu username)
git remote add origin https://github.com/USERNAME/mcp-confluence.git

# Ou se preferir usar SSH:
git remote add origin git@github.com:USERNAME/mcp-confluence.git

# Fazer push do código
git push -u origin main
```

### 3. Verificar se Funcionou
```bash
git remote -v
git status
```

## 🔒 Segurança

### Arquivos Protegidos
- ✅ `.env` - **NÃO** será commitado (contém suas credenciais)
- ✅ `node_modules/` - **NÃO** será commitado
- ✅ `dist/` - **NÃO** será commitado (pode ser recriado)

### Arquivos Incluídos
- ✅ `env.example` - Exemplo de configuração (sem credenciais reais)
- ✅ `cursor-config.json` - Configuração para o Cursor
- ✅ Todo o código fonte em `src/`
- ✅ Documentação completa

## 📝 Próximos Passos

1. **Subir no GitHub** (usando os passos acima)
2. **Configurar no Cursor** (usando o `CONFIGURACAO_CURSOR.md`)
3. **Testar as funcionalidades** do MCP

## 🎯 Benefícios de Subir no GitHub

- ✅ **Backup** do seu código
- ✅ **Versionamento** das mudanças
- ✅ **Compartilhamento** com outros desenvolvedores
- ✅ **Histórico** de desenvolvimento
- ✅ **Issues e Pull Requests** para melhorias

## 🔄 Para Futuras Atualizações

```bash
# Após fazer mudanças
git add .
git commit -m "feat: descrição da mudança"
git push origin main
```

## 📋 Checklist

- [ ] Criar repositório no GitHub
- [ ] Adicionar remote origin
- [ ] Fazer push do código
- [ ] Verificar se todos os arquivos estão lá
- [ ] Confirmar que `.env` NÃO está no GitHub
- [ ] Configurar MCP no Cursor
- [ ] Testar funcionalidades
