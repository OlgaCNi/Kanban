function validateColumnNames(names) {
  const editedNames = names.map((eName) => {
    return eName.trim().toLowerCase();
  });
  if (editedNames.some((name) => name === "")) {
    return "Column name is required";
  }
  if (editedNames.length > new Set(editedNames).size) {
    return "Column name must be unique";
  }
  return null;
}

export default validateColumnNames;
