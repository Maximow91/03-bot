export const unrecognizedMessagePresenter = {
  commandList(): string {
    return (
      "Рад буду помочь, выбери команду:\n" +
      "/convert <сумма> <из валюты> <в валюту> — конвертация, например /convert 100 USD EUR\n" +
      "/weather <город> — погода сейчас, например /weather Минск"
    );
  },
};
