// Database abstraction layer
// For production, connect to a real database (PostgreSQL, MySQL, etc.)
// For demo/deployment on Vercel, we use an in-memory store

interface DbRecord {
  [key: string]: unknown;
}

// In-memory data store (resets on cold start - for demo purposes)
const store: Record<string, DbRecord[]> = {
  users: [],
  classes: [],
  enrollments: [],
  materials: [],
  material_progress: [],
  quizzes: [],
  quiz_questions: [],
  quiz_submissions: [],
  certificates: [],
  discussions: [],
  comments: [],
  prayers: [],
  notifications: [],
  pages: [],
  testimonies: [],
  content_items: [],
};

// Simple query builder to mimic SQL-like operations
class Database {
  private getTable(table: string): DbRecord[] {
    if (!store[table]) store[table] = [];
    return store[table];
  }

  prepare(sql: string) {
    return {
      run: (...params: unknown[]) => {
        return this.executeWrite(sql, params);
      },
      get: (...params: unknown[]) => {
        return this.executeRead(sql, params, true);
      },
      all: (...params: unknown[]) => {
        return this.executeRead(sql, params, false);
      },
    };
  }

  private executeWrite(sql: string, params: unknown[]) {
    const lowerSql = sql.toLowerCase().trim();

    if (lowerSql.startsWith('insert into')) {
      return this.handleInsert(sql, params);
    } else if (lowerSql.startsWith('update')) {
      return this.handleUpdate(sql, params);
    } else if (lowerSql.startsWith('delete')) {
      return this.handleDelete(sql, params);
    }
    return { changes: 0 };
  }

  private executeRead(sql: string, params: unknown[], single: boolean) {
    const lowerSql = sql.toLowerCase().trim();

    if (lowerSql.startsWith('select count')) {
      return this.handleCount(sql, params, single);
    }

    return this.handleSelect(sql, params, single);
  }

  private handleInsert(sql: string, params: unknown[]) {
    const tableMatch = sql.match(/insert\s+into\s+(\w+)/i);
    if (!tableMatch) return { changes: 0 };

    const table = tableMatch[1];
    const columnsMatch = sql.match(/\(([^)]+)\)\s*values/i);
    if (!columnsMatch) return { changes: 0 };

    const columns = columnsMatch[1].split(',').map(c => c.trim());
    const record: DbRecord = {};

    columns.forEach((col, idx) => {
      record[col] = params[idx] !== undefined ? params[idx] : null;
    });

    // Add default timestamps if not provided
    if (!record.createdAt) record.createdAt = new Date().toISOString();
    if (!record.updatedAt) record.updatedAt = new Date().toISOString();

    this.getTable(table).push(record);
    return { changes: 1 };
  }

  private handleUpdate(sql: string, params: unknown[]) {
    const tableMatch = sql.match(/update\s+(\w+)\s+set/i);
    if (!tableMatch) return { changes: 0 };

    const table = tableMatch[1];
    const data = this.getTable(table);

    // Simple: last param is the WHERE id
    const id = params[params.length - 1];
    const idx = data.findIndex(r => r.id === id);
    if (idx === -1) return { changes: 0 };

    // Update updatedAt
    data[idx].updatedAt = new Date().toISOString();
    return { changes: 1 };
  }

  private handleDelete(sql: string, params: unknown[]) {
    const tableMatch = sql.match(/delete\s+from\s+(\w+)/i);
    if (!tableMatch) return { changes: 0 };

    const table = tableMatch[1];
    const data = this.getTable(table);
    const id = params[0];
    const idx = data.findIndex(r => r.id === id);
    if (idx === -1) return { changes: 0 };

    data.splice(idx, 1);
    return { changes: 1 };
  }

  private handleCount(sql: string, params: unknown[], single: boolean) {
    const tableMatch = sql.match(/from\s+(\w+)/i);
    if (!tableMatch) return single ? { count: 0 } : [{ count: 0 }];

    const table = tableMatch[1];
    let data = this.getTable(table);

    // Apply WHERE filters
    data = this.applyWhere(sql, data, params);

    const result = { count: data.length };
    return single ? result : [result];
  }

  private handleSelect(sql: string, params: unknown[], single: boolean) {
    const tableMatch = sql.match(/from\s+(\w+)/i);
    if (!tableMatch) return single ? undefined : [];

    const table = tableMatch[1];
    let data = [...this.getTable(table)];

    // Apply WHERE filters
    data = this.applyWhere(sql, data, params);

    // Apply ORDER BY
    if (sql.toLowerCase().includes('order by') && sql.toLowerCase().includes('desc')) {
      data.sort((a, b) => {
        const dateA = new Date(a.createdAt as string).getTime();
        const dateB = new Date(b.createdAt as string).getTime();
        return dateB - dateA;
      });
    }

    // Apply LIMIT
    const limitMatch = sql.match(/limit\s+(\d+)/i);
    if (limitMatch) {
      data = data.slice(0, parseInt(limitMatch[1]));
    }

    // Join user names for display
    data = data.map(record => {
      const enriched = { ...record };
      if (record.userId) {
        const user = store.users.find(u => u.id === record.userId);
        if (user) enriched.userName = user.name;
      }
      if (record.classId) {
        const cls = store.classes.find(c => c.id === record.classId);
        if (cls) enriched.className = cls.title;
      }
      if (record.teacherId) {
        const teacher = store.users.find(u => u.id === record.teacherId);
        if (teacher) enriched.teacherName = teacher.name;
      }
      if (record.mentorId) {
        const mentor = store.users.find(u => u.id === record.mentorId);
        if (mentor) enriched.mentorName = mentor.name;
      }
      return enriched;
    });

    if (single) {
      return data[0] || undefined;
    }
    return data;
  }

  private applyWhere(sql: string, data: DbRecord[], params: unknown[]): DbRecord[] {
    const lowerSql = sql.toLowerCase();
    let paramIdx = 0;

    // Handle email = ?
    if (lowerSql.includes('email = ?') || lowerSql.includes('where email')) {
      const val = params[paramIdx++];
      data = data.filter(r => r.email === val);
    }

    // Handle id = ?
    if (lowerSql.includes('where id = ?') || lowerSql.match(/where\s+\w+\.id\s*=\s*\?/)) {
      const val = params[paramIdx] || params[0];
      data = data.filter(r => r.id === val);
    }

    // Handle slug = ?
    if (lowerSql.includes('slug = ?')) {
      const val = params[paramIdx++];
      data = data.filter(r => r.slug === val);
    }

    // Handle classId = ?
    if (lowerSql.includes('classid = ?') || lowerSql.includes('m.classid = ?') || lowerSql.includes('d.classid = ?')) {
      data = data.filter(r => r.classId === params[paramIdx++]);
    }

    // Handle role = ?
    if (lowerSql.includes('role = ?')) {
      data = data.filter(r => r.role === params[paramIdx++]);
    }

    // Handle type = ?
    if (lowerSql.includes('and type = ?')) {
      data = data.filter(r => r.type === params[paramIdx++]);
    }

    // Handle topic = ?
    if (lowerSql.includes('topic = ?')) {
      data = data.filter(r => r.topic === params[paramIdx++]);
    }

    // Handle level = ?
    if (lowerSql.includes('level = ?')) {
      data = data.filter(r => r.level === params[paramIdx++]);
    }

    // Handle category = ?
    if (lowerSql.includes('category = ?') && !lowerSql.includes('classid')) {
      data = data.filter(r => r.category === params[paramIdx++]);
    }

    // Handle section = ?
    if (lowerSql.includes('section = ?')) {
      data = data.filter(r => r.section === params[paramIdx++]);
    }

    // Handle isActive = 1
    if (lowerSql.includes('isactive = 1')) {
      data = data.filter(r => r.isActive === 1 || r.isActive === true);
    }

    // Handle isPublished = 1
    if (lowerSql.includes('ispublished = 1')) {
      data = data.filter(r => r.isPublished === 1 || r.isPublished === true);
    }

    // Handle isApproved = 1
    if (lowerSql.includes('isapproved = 1')) {
      data = data.filter(r => r.isApproved === 1 || r.isApproved === true);
    }

    // Handle isRead = 0
    if (lowerSql.includes('isread = 0')) {
      data = data.filter(r => r.isRead === 0 || r.isRead === false);
    }

    // Handle targetId = ? or type = 'GLOBAL'
    if (lowerSql.includes("targetid = ? or type = 'global'")) {
      const val = params[0];
      data = data.filter(r => r.targetId === val || r.type === 'GLOBAL');
    }

    // Handle userId = ?
    if (lowerSql.includes('userid = ?') || lowerSql.includes('cert.userid = ?')) {
      const val = params[paramIdx] || params[0];
      data = data.filter(r => r.userId === val);
    }

    // Handle LIKE search
    if (lowerSql.includes('like ?')) {
      const searchVal = String(params[paramIdx] || params[0] || '').replace(/%/g, '').toLowerCase();
      if (searchVal) {
        data = data.filter(r =>
          String(r.name || '').toLowerCase().includes(searchVal) ||
          String(r.email || '').toLowerCase().includes(searchVal)
        );
      }
    }

    return data;
  }

  // No-op for pragma
  pragma(_setting: string) {}

  // No-op for exec (tables are in-memory)
  exec(_sql: string) {}
}

const db = new Database();
export default db;
