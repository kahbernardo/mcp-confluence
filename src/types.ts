export interface ConfluencePage {
  id: string;
  title: string;
  type: string;
  status: string;
  space?: {
    key: string;
    name: string;
  };
  body?: {
    storage?: {
      value: string;
    };
  };
  _links?: {
    webui?: string;
  };
}

export interface ConfluenceSpace {
  key: string;
  name: string;
  type: string;
  status: string;
}

export interface ConfluenceSearchResult {
  results: ConfluencePage[];
  totalSize: number;
  start: number;
  limit: number;
}

export interface ConfluenceConfig {
  domain: string;
  apiToken: string;
  email: string;
}

export interface CreatePageRequest {
  title: string;
  spaceKey: string;
  content: string;
  parentId?: string;
}

export interface UpdatePageRequest {
  id: string;
  title: string;
  content: string;
  version: number;
}
