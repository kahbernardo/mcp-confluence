import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { ConfluenceClient } from './confluence-client.js';
import { ConfluenceConfig } from './types.js';
import dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

// Configuração do Confluence
const config: ConfluenceConfig = {
  domain: process.env.CONFLUENCE_DOMAIN || 'https://clarodigital.atlassian.net',
  apiToken: process.env.CONFLUENCE_API_TOKEN || '',
  email: process.env.CONFLUENCE_EMAIL || ''
};

// Inicializar cliente do Confluence
const confluenceClient = new ConfluenceClient(config);

// Criar servidor MCP
const server = new Server(
  {
    name: 'confluence-mcp',
    version: '1.0.0',
  }
);

// Tool: Listar espaços do Confluence
const listSpacesTool: Tool = {
  name: 'list_spaces',
  description: 'Lista todos os espaços disponíveis no Confluence',
  inputSchema: {
    type: 'object',
    properties: {},
    required: [],
  },
};

// Tool: Buscar páginas
const getPagesTool: Tool = {
  name: 'get_pages',
  description: 'Busca páginas do Confluence, opcionalmente filtrando por espaço',
  inputSchema: {
    type: 'object',
    properties: {
      spaceKey: {
        type: 'string',
        description: 'Chave do espaço para filtrar páginas (opcional)',
      },
      limit: {
        type: 'number',
        description: 'Número máximo de páginas para retornar (padrão: 25)',
        default: 25,
      },
    },
    required: [],
  },
};

// Tool: Buscar página específica
const getPageTool: Tool = {
  name: 'get_page',
  description: 'Busca uma página específica do Confluence pelo ID',
  inputSchema: {
    type: 'object',
    properties: {
      pageId: {
        type: 'string',
        description: 'ID da página para buscar',
      },
    },
    required: ['pageId'],
  },
};

// Tool: Pesquisar páginas
const searchPagesTool: Tool = {
  name: 'search_pages',
  description: 'Pesquisa páginas no Confluence usando texto de busca',
  inputSchema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'Texto para pesquisar nas páginas',
      },
      spaceKey: {
        type: 'string',
        description: 'Chave do espaço para limitar a pesquisa (opcional)',
      },
      limit: {
        type: 'number',
        description: 'Número máximo de resultados (padrão: 25)',
        default: 25,
      },
    },
    required: ['query'],
  },
};

// Tool: Criar página
const createPageTool: Tool = {
  name: 'create_page',
  description: 'Cria uma nova página no Confluence',
  inputSchema: {
    type: 'object',
    properties: {
      title: {
        type: 'string',
        description: 'Título da página',
      },
      spaceKey: {
        type: 'string',
        description: 'Chave do espaço onde criar a página',
      },
      content: {
        type: 'string',
        description: 'Conteúdo da página em formato Confluence Storage',
      },
      parentId: {
        type: 'string',
        description: 'ID da página pai (opcional)',
      },
    },
    required: ['title', 'spaceKey', 'content'],
  },
};

// Tool: Atualizar página
const updatePageTool: Tool = {
  name: 'update_page',
  description: 'Atualiza uma página existente no Confluence',
  inputSchema: {
    type: 'object',
    properties: {
      pageId: {
        type: 'string',
        description: 'ID da página para atualizar',
      },
      title: {
        type: 'string',
        description: 'Novo título da página',
      },
      content: {
        type: 'string',
        description: 'Novo conteúdo da página em formato Confluence Storage',
      },
      version: {
        type: 'number',
        description: 'Versão atual da página',
      },
    },
    required: ['pageId', 'title', 'content', 'version'],
  },
};

// Tool: Deletar página
const deletePageTool: Tool = {
  name: 'delete_page',
  description: 'Deleta uma página do Confluence',
  inputSchema: {
    type: 'object',
    properties: {
      pageId: {
        type: 'string',
        description: 'ID da página para deletar',
      },
    },
    required: ['pageId'],
  },
};

// Tool: Buscar conteúdo da página
const getPageContentTool: Tool = {
  name: 'get_page_content',
  description: 'Busca apenas o conteúdo de uma página específica',
  inputSchema: {
    type: 'object',
    properties: {
      pageId: {
        type: 'string',
        description: 'ID da página para buscar o conteúdo',
      },
    },
    required: ['pageId'],
  },
};

// Registrar handlers para as tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      listSpacesTool,
      getPagesTool,
      getPageTool,
      searchPagesTool,
      createPageTool,
      updatePageTool,
      deletePageTool,
      getPageContentTool,
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'list_spaces':
        const spaces = await confluenceClient.getSpaces();
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(spaces, null, 2),
            },
          ],
        };

      case 'get_pages':
        const pages = await confluenceClient.getPages(
          args?.spaceKey as string | undefined, 
          args?.limit as number | undefined
        );
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(pages, null, 2),
            },
          ],
        };

      case 'get_page':
        const page = await confluenceClient.getPage(args?.pageId as string);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(page, null, 2),
            },
          ],
        };

      case 'search_pages':
        const searchResults = await confluenceClient.searchPages(
          args?.query as string, 
          args?.spaceKey as string | undefined, 
          args?.limit as number | undefined
        );
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(searchResults, null, 2),
            },
          ],
        };

      case 'create_page':
        const newPage = await confluenceClient.createPage({
          title: args?.title as string,
          spaceKey: args?.spaceKey as string,
          content: args?.content as string,
          parentId: args?.parentId as string | undefined,
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(newPage, null, 2),
            },
          ],
        };

      case 'update_page':
        const updatedPage = await confluenceClient.updatePage({
          id: args?.pageId as string,
          title: args?.title as string,
          content: args?.content as string,
          version: args?.version as number,
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(updatedPage, null, 2),
            },
          ],
        };

      case 'delete_page':
        await confluenceClient.deletePage(args?.pageId as string);
        return {
          content: [
            {
              type: 'text',
              text: `Página ${args?.pageId} deletada com sucesso.`,
            },
          ],
        };

      case 'get_page_content':
        const content = await confluenceClient.getPageContent(args?.pageId as string);
        return {
          content: [
            {
              type: 'text',
              text: content,
            },
          ],
        };

      default:
        throw new Error(`Tool desconhecida: ${name}`);
    }
  } catch (error) {
    console.error(`Erro ao executar tool ${name}:`, error);
    return {
      content: [
        {
          type: 'text',
          text: `Erro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        },
      ],
      isError: true,
    };
  }
});

// Inicializar servidor
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Server do Confluence iniciado');
}

main().catch(console.error);
