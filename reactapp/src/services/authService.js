export const authenticateUser = (username, password) => {
  if (username === "hr" && password === "hr@123") {
    return { username: "HR User", role: "HR" };
  }

  if (username === "employee" && password === "emp@123") {
    return { username: "Employee User", role: "EMPLOYEE" };
  }

  return null;
};
