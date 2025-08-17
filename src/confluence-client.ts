import axios, { AxiosInstance } from 'axios';
import { ConfluenceConfig, ConfluencePage, ConfluenceSpace, ConfluenceSearchResult, CreatePageRequest, UpdatePageRequest } from './types.js';

export class ConfluenceClient {
  private client: AxiosInstance;
  private config: ConfluenceConfig;

  constructor(config: ConfluenceConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: `${config.domain}/wiki/rest/api`,
      auth: {
        username: config.email,
        password: config.apiToken
      },
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });
  }

  async getSpaces(): Promise<ConfluenceSpace[]> {
    try {
      const response = await this.client.get('/space');
      return response.data.results;
    } catch (error) {
      console.error('Erro ao buscar espaços:', error);
      throw error;
    }
  }

  async getPages(spaceKey?: string, limit: number = 25): Promise<ConfluencePage[]> {
    try {
      const params: any = { limit };
      if (spaceKey) {
        params.spaceKey = spaceKey;
      }
      
      const response = await this.client.get('/content', { params });
      return response.data.results;
    } catch (error) {
      console.error('Erro ao buscar páginas:', error);
      throw error;
    }
  }

  async getPage(pageId: string): Promise<ConfluencePage> {
    try {
      const response = await this.client.get(`/content/${pageId}`, {
        params: {
          expand: 'body.storage,space'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar página:', error);
      throw error;
    }
  }

  async searchPages(query: string, spaceKey?: string, limit: number = 25): Promise<ConfluenceSearchResult> {
    try {
      const params: any = {
        cql: `text ~ "${query}"`,
        limit,
        expand: 'body.storage,space'
      };
      
      if (spaceKey) {
        params.cql = `space = "${spaceKey}" AND text ~ "${query}"`;
      }

      const response = await this.client.get('/content/search', { params });
      return response.data;
    } catch (error) {
      console.error('Erro ao pesquisar páginas:', error);
      throw error;
    }
  }

  async createPage(request: CreatePageRequest): Promise<ConfluencePage> {
    try {
      const pageData = {
        type: 'page',
        title: request.title,
        space: { key: request.spaceKey },
        body: {
          storage: {
            value: request.content,
            representation: 'storage'
          }
        },
        ...(request.parentId && { ancestors: [{ id: request.parentId }] })
      };

      const response = await this.client.post('/content', pageData);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar página:', error);
      throw error;
    }
  }

  async updatePage(request: UpdatePageRequest): Promise<ConfluencePage> {
    try {
      const pageData = {
        version: { number: request.version + 1 },
        title: request.title,
        type: 'page',
        body: {
          storage: {
            value: request.content,
            representation: 'storage'
          }
        }
      };

      const response = await this.client.put(`/content/${request.id}`, pageData);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar página:', error);
      throw error;
    }
  }

  async deletePage(pageId: string): Promise<void> {
    try {
      await this.client.delete(`/content/${pageId}`);
    } catch (error) {
      console.error('Erro ao deletar página:', error);
      throw error;
    }
  }

  async getPageContent(pageId: string): Promise<string> {
    try {
      const page = await this.getPage(pageId);
      return page.body?.storage?.value || '';
    } catch (error) {
      console.error('Erro ao buscar conteúdo da página:', error);
      throw error;
    }
  }
}
