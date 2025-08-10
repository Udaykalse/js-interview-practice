function fetchRole(roleID) {
  switch (roleID) {
    case 1:
      return "Admin";
    case 2:
      return "Moderator";
    case 3:
      return "pecial user";
    default:
      return "User";
  }
  const createRoleObj = {
    1: "Admin",
    2: "Moderator",
    3: "Special user",
  };
  return createRoleObj[roleID] || User;
}

console.log(fetchRole(4));
