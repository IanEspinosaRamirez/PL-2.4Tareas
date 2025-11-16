/// <reference types="bun-types" />

declare module 'bun:sqlite' {
  export interface QueryResult {
    changes: number;
    lastInsertRowid: number;
  }

  export class Statement {
    get(...params: any[]): any;
    all(...params: any[]): any[];
    run(...params: any[]): QueryResult;
  }

  export class Database {
    constructor(filename: string);
    query(sql: string): Statement;
    exec(sql: string): void;
    close(): void;
  }
}

