/**
 * Shared runtime store for departments and HR department assignments.
 * Module-level state persists for the browser session.
 */

export interface Department {
  id: number;
  name: string;
  description: string;
  head: string;
  count: number;
  status: 'active' | 'inactive';
  assignedHrIds: number[];
}

export interface HrUser {
  id: number;
  name: string;
  email: string;
}

// Seed departments
let departments: Department[] = [
  { id: 1, name: 'Engineering', description: 'Software development and R&D', head: 'Arjun Sharma', count: 58, status: 'active', assignedHrIds: [] },
  { id: 2, name: 'Sales & Marketing', description: 'Business development', head: 'Suresh Kumar', count: 32, status: 'active', assignedHrIds: [] },
  { id: 3, name: 'HR & Admin', description: 'Human resources and administration', head: 'Priya Nair', count: 18, status: 'active', assignedHrIds: [] },
  { id: 4, name: 'Finance', description: 'Accounts and finance', head: 'Anjali Desai', count: 14, status: 'active', assignedHrIds: [] },
  { id: 5, name: 'Operations', description: 'Business operations', head: 'Deepa Pillai', count: 20, status: 'active', assignedHrIds: [] },
];

// Runtime HR users list (populated when an HR account is created)
let hrUsers: HrUser[] = [
  { id: 3, name: 'Sneha Patel', email: 'hr@techcorp.in' },
];

/** Get all departments (snapshot array) */
export function getDepartments(): Department[] {
  return departments.slice();
}

/** Get a single department by id */
export function getDepartmentById(id: number): Department | undefined {
  return departments.find(d => d.id === id);
}

/** Add or update a department */
export function upsertDepartment(dept: Omit<Department, 'id'> & { id?: number }): Department {
  if (dept.id) {
    departments = departments.map(d => d.id === dept.id ? { ...d, ...dept, id: d.id } : d);
    return departments.find(d => d.id === dept.id)!;
  }
  const newDept: Department = { ...dept, id: Date.now(), assignedHrIds: dept.assignedHrIds ?? [] };
  departments = [...departments, newDept];
  return newDept;
}

/**
 * Assign a set of department ids to an HR user.
 * Replaces any previous assignment for that HR.
 */
export function assignDepartmentsToHr(hrId: number, departmentIds: number[]): void {
  departments = departments.map(d => {
    const wasAssigned = d.assignedHrIds.includes(hrId);
    const shouldBeAssigned = departmentIds.includes(d.id);
    if (wasAssigned && !shouldBeAssigned) {
      return { ...d, assignedHrIds: d.assignedHrIds.filter(id => id !== hrId) };
    }
    if (!wasAssigned && shouldBeAssigned) {
      return { ...d, assignedHrIds: [...d.assignedHrIds, hrId] };
    }
    return d;
  });
}

/** Return department ids assigned to a specific HR user */
export function getHrDepartmentIds(hrId: number): number[] {
  return departments.filter(d => d.assignedHrIds.includes(hrId)).map(d => d.id);
}

/** Return departments assigned to a specific HR user */
export function getHrDepartments(hrId: number): Department[] {
  return departments.filter(d => d.assignedHrIds.includes(hrId));
}

/** Get all known HR users */
export function getHrUsers(): HrUser[] {
  return hrUsers.slice();
}

/** Register a new HR user into the HR users list */
export function registerHrUser(user: HrUser): void {
  if (!hrUsers.find(h => h.id === user.id)) {
    hrUsers = [...hrUsers, user];
  }
}
