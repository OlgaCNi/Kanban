function validateRequired(value) {
  if (value.trim() === "") {
    return "Can't be empty";
  }
  return null;
}

export default validateRequired;
