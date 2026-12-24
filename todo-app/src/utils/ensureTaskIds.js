function ensureTaskIds(data) {
  return {
    ...data,
    boards: data.boards.map((board) => ({
      ...board,
      columns: board.columns.map((column) => ({
        ...column,
        tasks: column.tasks.map((task) => ({
          ...task,
          id: task.id ?? crypto.randomUUID(),
        })),
      })),
    })),
  };
}

export default ensureTaskIds;
