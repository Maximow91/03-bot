import { telegramApiClient } from "../adapters/telegram-api-client.ts";
import { startGreetingPresenter } from "../presentation/start-greeting-presenter.ts";

export interface StartGreetingInput {
  chatId: number;
  firstName?: string;
}

export const startGreetingUseCase = {
  async execute({ chatId, firstName }: StartGreetingInput): Promise<void> {
    await telegramApiClient.sendMessage(chatId, startGreetingPresenter.greeting(firstName));
  },
};
