import { telegramApiClient } from "../adapters/telegram-api-client.ts";
import { unrecognizedMessagePresenter } from "../presentation/unrecognized-message-presenter.ts";

export interface UnrecognizedMessageInput {
  chatId: number;
}

export const unrecognizedMessageUseCase = {
  async execute({ chatId }: UnrecognizedMessageInput): Promise<void> {
    await telegramApiClient.sendMessage(chatId, unrecognizedMessagePresenter.commandList());
  },
};
