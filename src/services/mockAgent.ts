let memory: Record<string, string> = {};

export async function mockAgentResponse(prompt: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const lower = prompt.toLowerCase();

  if (lower.includes("calculate") || lower.includes("10 plus 5")) {
    return {
      chosen_tool: "calculator",
      response: { result: 15 },
    };
  }

  if (lower.includes("remember my cat's name is")) {
    const name = prompt.split("is")[1]?.trim();
    memory["cat_name"] = name;

    return {
      chosen_tool: "memory_save",
      response: {
        key: "cat_name",
        value: name,
        status: "saved",
      },
    };
  }

  if (lower.includes("what is my cat's name")) {
    return {
      chosen_tool: "memory_read",
      response: {
        key: "cat_name",
        value: memory["cat_name"] ?? null,
      },
    };
  }

  return { error: "I do not have a tool for that." };
}
