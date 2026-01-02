// Implementation detail
const conversations = new Map<string, string>();

// Export public interface
export const conversationRepository = {
  getLastReponseId: (conversationId: string) =>
    conversations.get(conversationId),

  setLastReponseId: (conversationId: string, responseId: string) =>
    conversations.set(conversationId, responseId),
};
