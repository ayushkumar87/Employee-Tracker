import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => useContext(AdminContext);

export const AdminProvider = ({ children }) => {
  // ─── MASTER EMPLOYEES LIST ───
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('rewardai_admin_employees');
    if (saved) return JSON.parse(saved);
    // Initial mock seed
    return [
      { id: 'emp_1', name: 'sk', email: 'sk@company.com', dept: 'Engineering', designation: 'Software Engineer', status: 'Active', score: 92, avatar: 'sk' },
      { id: 'emp_2', name: 'Sarah Miller', email: 'sarah@company.com', dept: 'Marketing', designation: 'Product Marketer', status: 'On Leave', score: 88, avatar: 'Sarah' },
      { id: 'emp_3', name: 'Mike Ross', email: 'mike@company.com', dept: 'Sales', designation: 'Account Executive', status: 'Active', score: 95, avatar: 'Mike' },
      { id: 'emp_4', name: 'Alice Johnson', email: 'alice@company.com', dept: 'Engineering', designation: 'Senior Engineer', status: 'Active', score: 90, avatar: 'Alice' },
    ];
  });

  // ─── MASTER FEEDBACK LIST ───
  const [feedback, setFeedback] = useState(() => {
    const saved = localStorage.getItem('rewardai_admin_feedback');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'fb_1', empId: 'emp_1', empName: 'sk', text: 'Great environment, but we need better coffee.', type: 'Improvement', sentiment: 'Neutral', date: '2026-05-09' },
      { id: 'fb_2', empId: 'emp_3', empName: 'Mike Ross', text: 'The new reward system is highly motivating!', type: 'Praise', sentiment: 'Positive', date: '2026-05-10' },
    ];
  });

  // ─── MASTER BONUSES LIST ───
  const [bonuses, setBonuses] = useState(() => {
    const saved = localStorage.getItem('rewardai_admin_bonuses');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'bn_1', empName: 'sk', dept: 'Engineering', amount: 500, type: 'Performance', date: '2026-05-01', status: 'Paid' },
      { id: 'bn_2', empName: 'Sarah Miller', dept: 'Marketing', amount: 250, type: 'Festival', date: '2026-05-05', status: 'Processing' },
    ];
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem('rewardai_admin_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('rewardai_admin_feedback', JSON.stringify(feedback));
  }, [feedback]);

  useEffect(() => {
    localStorage.setItem('rewardai_admin_bonuses', JSON.stringify(bonuses));
  }, [bonuses]);

  // Actions
  const addEmployee = (emp) => setEmployees(p => [{ id: `emp_${Date.now()}`, ...emp }, ...p]);
  const updateEmployee = (id, data) => setEmployees(p => p.map(e => e.id === id ? { ...e, ...data } : e));
  const suspendEmployee = (id) => updateEmployee(id, { status: 'Suspended' });
  const deleteEmployee = (id) => setEmployees(p => p.filter(e => e.id !== id));

  const addFeedback = (fb) => setFeedback(p => [{ id: `fb_${Date.now()}`, ...fb }, ...p]);
  
  const grantBonus = (bonus) => {
    setBonuses(p => [{ id: `bn_${Date.now()}`, date: new Date().toLocaleDateString(), status: 'Paid', ...bonus }, ...p]);
  };

  // Helper to globally grant points (In a real app, this updates the specific employee's row in DB)
  // Here we just use a toast since the admin doesn't actually log in as the user right now.
  const [adminToast, setAdminToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setAdminToast({ text: msg, type });
    setTimeout(() => setAdminToast(null), 3000);
  };

  const grantPoints = (empId, amount, reason) => {
    const emp = employees.find(e => e.id === empId);
    showToast(`Successfully granted ${amount} points to ${emp?.name || 'Employee'}`);
    // Simulate updating the user's specific local storage if we were multi-tenant
  };

  return (
    <AdminContext.Provider value={{
      employees, addEmployee, updateEmployee, suspendEmployee, deleteEmployee,
      feedback, addFeedback,
      bonuses, grantBonus,
      grantPoints,
      adminToast, showToast
    }}>
      {children}
    </AdminContext.Provider>
  );
};
